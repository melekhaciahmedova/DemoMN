using System.Text.Json;
using Microsoft.EntityFrameworkCore.ChangeTracking;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Common.Interfaces.Services;
using DemoMN.Application.Common.Models;

namespace DemoMN.Infrastructure.Services.Triggers;

public class TriggerExecutionService : ITriggerExecutionService
{
    private readonly IServiceProvider _serviceProvider;
    private readonly ITriggerRepository _triggerRepository;
    private readonly ITriggerPipelineRepository _pipelineRepository;
    private readonly ITriggerLoader _triggerLoader;
    private readonly ILogger<TriggerExecutionService> _logger;

    public TriggerExecutionService(
        IServiceProvider serviceProvider,
        ITriggerRepository triggerRepository,
        ITriggerPipelineRepository pipelineRepository,
        ITriggerLoader triggerLoader,
        ILogger<TriggerExecutionService> logger)
    {
        _serviceProvider = serviceProvider;
        _triggerRepository = triggerRepository;
        _pipelineRepository = pipelineRepository;
        _triggerLoader = triggerLoader;
        _logger = logger;
    }

    public async Task<Result<bool>> ExecuteTriggersAsync(
        string entityName, string eventType, object entity,
        EntityEntry? entityEntry, CancellationToken cancellationToken)
    {
        try
        {
            _logger.LogInformation("[TriggerExecution] ExecuteTriggersAsync called for {EntityName} - {EventType}", entityName, eventType);

            var pipeline = await _pipelineRepository.GetActivePipelineByEntityAsync(
                entityName, eventType, cancellationToken);

            if (pipeline != null)
            {
                _logger.LogInformation("[TriggerExecution] Pipeline found, executing pipeline triggers");
                return await ExecutePipelineTriggersAsync(pipeline, entityName, eventType, entity, entityEntry, cancellationToken);
            }

            _logger.LogInformation("[TriggerExecution] No pipeline, executing legacy triggers");
            return await ExecuteLegacyTriggersAsync(entityName, eventType, entity, entityEntry, cancellationToken);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "[TriggerExecution] Error in trigger execution");
            return Result<bool>.Fail($"Trigger execution failed: {ex.Message}");
        }
    }

    private async Task<Result<bool>> ExecutePipelineTriggersAsync(
        DemoMN.Domain.Entities.TriggerPipeline pipeline,
        string entityName, string eventType, object entity,
        EntityEntry? entityEntry, CancellationToken cancellationToken)
    {
        var steps = JsonSerializer.Deserialize<List<PipelineStepDto>>(pipeline.StepsJson,
            new JsonSerializerOptions { PropertyNameCaseInsensitive = true });

        if (steps == null || !steps.Any()) return Result<bool>.Ok(true);

        var context = new TriggerContext();

        foreach (var step in steps)
        {
            if (step.Mode.Equals("parallel", StringComparison.OrdinalIgnoreCase))
            {
                var triggerNames = step.TriggerNames ?? new List<string>();
                if (triggerNames.Count == 0) continue;

                var tasks = new List<Task<(string Name, Result<Dictionary<string, object?>> Result)>>();
                foreach (var name in triggerNames)
                {
                    var isolatedContext = context.Clone();
                    ResolveInputVariables(step.InputVariables, context, isolatedContext);
                    tasks.Add(ExecuteTriggerInScopeAsync(name, entityName, eventType, entity, entityEntry, isolatedContext, cancellationToken));
                }

                var parallelResults = await Task.WhenAll(tasks);
                foreach (var (name, triggerResult) in parallelResults)
                {
                    if (triggerResult.Success && triggerResult.Data != null)
                    {
                        if (!string.IsNullOrEmpty(step.OutputAlias))
                            foreach (var kvp in triggerResult.Data)
                                context.Variables[$"{step.OutputAlias}.{name}.{kvp.Key}"] = kvp.Value;
                        foreach (var kvp in triggerResult.Data)
                            context.Variables[$"{name}.{kvp.Key}"] = kvp.Value;
                    }
                }
            }
            else
            {
                var triggerName = step.TriggerName;
                if (string.IsNullOrEmpty(triggerName)) continue;

                ResolveInputVariables(step.InputVariables, context, context);
                var (name, triggerResult) = await ExecuteSingleTriggerAsync(
                    triggerName, entityName, eventType, entity, entityEntry, context, cancellationToken);

                if (triggerResult.Success && triggerResult.Data != null)
                    context.MergeReturnValues(step.OutputAlias, triggerResult.Data);
            }
        }

        return Result<bool>.Ok(true);
    }

    private async Task<Result<bool>> ExecuteLegacyTriggersAsync(
        string entityName, string eventType, object entity,
        EntityEntry? entityEntry, CancellationToken cancellationToken)
    {
        var triggers = await _triggerRepository.GetActiveTriggersByEntityAsync(entityName, eventType, cancellationToken);
        _logger.LogInformation("[TriggerExecution] Found {Count} active triggers for {EntityName} - {EventType}", triggers.Count, entityName, eventType);
        if (!triggers.Any()) return Result<bool>.Ok(true);

        foreach (var trigger in triggers.OrderBy(t => t.ExecutionOrder))
        {
            try
            {
                _logger.LogInformation("[TriggerExecution] Loading trigger {Name}, ActionQuery={Path}", trigger.Name, trigger.ActionQuery);
                var handlerResult = await _triggerLoader.LoadTriggerAsync(trigger.Id, trigger.Name, trigger.ActionQuery, _serviceProvider, cancellationToken);
                if (!handlerResult.Success)
                {
                    _logger.LogWarning("[TriggerExecution] Failed to load trigger {Name}: {Message}", trigger.Name, handlerResult.Message);
                    continue;
                }
                _logger.LogInformation("[TriggerExecution] Executing trigger {Name}", trigger.Name);
                await handlerResult.Data!.ExecuteAsync(entity, entityEntry, cancellationToken);
            }
            catch (Exception ex) { _logger.LogError(ex, "Error executing trigger {TriggerName}", trigger.Name); }
        }

        return Result<bool>.Ok(true);
    }

    private async Task<(string Name, Result<Dictionary<string, object?>> Result)> ExecuteSingleTriggerAsync(
        string triggerName, string entityName, string eventType, object entity,
        EntityEntry? entityEntry, TriggerContext context, CancellationToken cancellationToken)
    {
        try
        {
            var trigger = await _triggerRepository.GetByNameAsync(triggerName, entityName, eventType, cancellationToken);
            if (trigger == null) return (triggerName, Result<Dictionary<string, object?>>.Fail($"Trigger '{triggerName}' not found"));

            var handlerResult = await _triggerLoader.LoadTriggerAsync(trigger.Id, trigger.Name, trigger.ActionQuery, _serviceProvider, cancellationToken);
            if (!handlerResult.Success) return (triggerName, Result<Dictionary<string, object?>>.Fail($"Failed to load: {handlerResult.Message}"));

            return (triggerName, await handlerResult.Data!.ExecuteWithContextAsync(entity, entityEntry, context, cancellationToken));
        }
        catch (Exception ex)
        {
            return (triggerName, Result<Dictionary<string, object?>>.Fail($"Trigger execution failed: {ex.Message}"));
        }
    }

    private async Task<(string Name, Result<Dictionary<string, object?>> Result)> ExecuteTriggerInScopeAsync(
        string triggerName, string entityName, string eventType, object entity,
        EntityEntry? entityEntry, TriggerContext context, CancellationToken cancellationToken)
    {
        using var scope = _serviceProvider.CreateScope();
        var scopedRepo = scope.ServiceProvider.GetRequiredService<ITriggerRepository>();
        var scopedLoader = scope.ServiceProvider.GetRequiredService<ITriggerLoader>();

        try
        {
            var trigger = await scopedRepo.GetByNameAsync(triggerName, entityName, eventType, cancellationToken);
            if (trigger == null) return (triggerName, Result<Dictionary<string, object?>>.Fail($"Trigger '{triggerName}' not found"));

            var handlerResult = await scopedLoader.LoadTriggerAsync(trigger.Id, trigger.Name, trigger.ActionQuery, scope.ServiceProvider, cancellationToken);
            if (!handlerResult.Success) return (triggerName, Result<Dictionary<string, object?>>.Fail($"Failed to load: {handlerResult.Message}"));

            return (triggerName, await handlerResult.Data!.ExecuteWithContextAsync(entity, entityEntry, context, cancellationToken));
        }
        catch (Exception ex)
        {
            return (triggerName, Result<Dictionary<string, object?>>.Fail($"Trigger execution failed: {ex.Message}"));
        }
    }

    private void ResolveInputVariables(Dictionary<string, string>? inputVariables, TriggerContext sourceContext, TriggerContext targetContext)
    {
        if (inputVariables == null) return;
        foreach (var kvp in inputVariables)
        {
            if (sourceContext.Variables.TryGetValue(kvp.Value, out var resolvedValue))
                targetContext.Variables[kvp.Key] = resolvedValue;
            else
                targetContext.Variables[kvp.Key] = kvp.Value;
        }
    }
}