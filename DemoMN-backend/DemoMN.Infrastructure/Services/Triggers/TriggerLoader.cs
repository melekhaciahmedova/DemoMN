using System.Reflection;
using System.Runtime.Loader;
using System.Text;
using Microsoft.CodeAnalysis;
using Microsoft.CodeAnalysis.CSharp;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.DependencyInjection;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Services;

namespace DemoMN.Infrastructure.Services.Triggers;

public class TriggerLoader : ITriggerLoader
{
    private readonly Dictionary<Guid, ITriggerHandler> _loadedTriggers = new();
    private readonly ILogger<TriggerLoader> _logger;

    public TriggerLoader(ILogger<TriggerLoader> logger)
    {
        _logger = logger;
    }

    public async Task<Result<ITriggerHandler>> LoadTriggerAsync(
        Guid triggerId, string triggerName, string codeFilePath,
        IServiceProvider serviceProvider, CancellationToken cancellationToken)
    {
        try
        {
            if (_loadedTriggers.TryGetValue(triggerId, out var cached))
                return Result<ITriggerHandler>.Ok(cached);

            if (string.IsNullOrWhiteSpace(codeFilePath))
                return Result<ITriggerHandler>.Fail($"Trigger code file path is empty for: {triggerName}");

            // DB-dən relative path gəlir: ProjectName.Infrastructure/Triggers/Generated/Trigger_X.cs
            // Faylın adını çıxar, volume mount olunmuş qovluqdan oxu
            var fileName = Path.GetFileName(codeFilePath);
            var fullPath = Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "Triggers", "Generated", fileName);

            _logger.LogInformation("[TriggerLoader] BaseDirectory={Base}, FileName={File}, FullPath={Full}",
                AppDomain.CurrentDomain.BaseDirectory, fileName, fullPath);

            if (!File.Exists(fullPath))
            {
                _logger.LogWarning("[TriggerLoader] File NOT found at {FullPath}", fullPath);
                return Result<ITriggerHandler>.Fail($"Trigger code file not found: {fullPath}");
            }

            _logger.LogInformation("[TriggerLoader] File found, compiling...");

            var code = await File.ReadAllTextAsync(fullPath, cancellationToken);
            var assembly = CompileTriggerCode(code, triggerId);
            var handler = CreateTriggerInstance(assembly, triggerId, triggerName, serviceProvider);

            _loadedTriggers[triggerId] = handler;
            return Result<ITriggerHandler>.Ok(handler);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error loading trigger {TriggerId}", triggerId);
            return Result<ITriggerHandler>.Fail($"Error loading trigger: {ex.Message}");
        }
    }

    private Assembly CompileTriggerCode(string code, Guid triggerId)
    {
        var syntaxTree = CSharpSyntaxTree.ParseText(code);
        var references = new List<MetadataReference>
        {
            MetadataReference.CreateFromFile(typeof(object).Assembly.Location),
            MetadataReference.CreateFromFile(typeof(Console).Assembly.Location),
            MetadataReference.CreateFromFile(typeof(System.Linq.Enumerable).Assembly.Location),
            MetadataReference.CreateFromFile(typeof(Microsoft.EntityFrameworkCore.DbContext).Assembly.Location),
            MetadataReference.CreateFromFile(typeof(Dapper.SqlMapper).Assembly.Location),
            MetadataReference.CreateFromFile(typeof(System.Data.Common.DbConnection).Assembly.Location),
            MetadataReference.CreateFromFile(typeof(Microsoft.CSharp.RuntimeBinder.CSharpArgumentInfo).Assembly.Location),
            MetadataReference.CreateFromFile(Assembly.GetExecutingAssembly().Location)
        };

        foreach (var assembly in AppDomain.CurrentDomain.GetAssemblies())
        {
            try
            {
                if (!assembly.IsDynamic && !string.IsNullOrEmpty(assembly.Location))
                    references.Add(MetadataReference.CreateFromFile(assembly.Location));
            }
            catch { }
        }

        var compilation = CSharpCompilation.Create(
            $"Trigger_{triggerId:N}",
            new[] { syntaxTree },
            references.Distinct(),
            new CSharpCompilationOptions(OutputKind.DynamicallyLinkedLibrary));

        using var ms = new MemoryStream();
        var result = compilation.Emit(ms);
        if (!result.Success)
        {
            var errors = string.Join("\n", result.Diagnostics.Select(d => d.ToString()));
            throw new InvalidOperationException($"Compilation failed:\n{errors}");
        }

        ms.Seek(0, SeekOrigin.Begin);
        return AssemblyLoadContext.Default.LoadFromStream(ms);
    }

    private ITriggerHandler CreateTriggerInstance(Assembly assembly, Guid triggerId, string triggerName, IServiceProvider serviceProvider)
    {
        var sanitizedName = SanitizeClassName(triggerName);
        var typeName = $"DemoMN.Infrastructure.Triggers.Generated.Trigger_{sanitizedName}";
        var type = assembly.GetType(typeName)
            ?? throw new InvalidOperationException($"Trigger type {typeName} not found in assembly");

        var constructor = type.GetConstructors().FirstOrDefault()
            ?? throw new InvalidOperationException($"No constructor found for {typeName}");

        var args = constructor.GetParameters()
            .Select(p => serviceProvider.GetRequiredService(p.ParameterType)).ToArray();

        return (ITriggerHandler)Activator.CreateInstance(type, args)!;
    }

    private string SanitizeClassName(string name)
    {
        var sb = new StringBuilder();
        foreach (var c in name)
            sb.Append(char.IsLetterOrDigit(c) || c == '_' ? c : '_');
        return sb.ToString();
    }
}