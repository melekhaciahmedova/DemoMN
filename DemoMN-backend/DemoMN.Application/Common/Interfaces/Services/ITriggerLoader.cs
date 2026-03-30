using DemoMN.Application.Common.BaseGenerics;

namespace DemoMN.Application.Common.Interfaces.Services;

public interface ITriggerLoader
{
    Task<Result<ITriggerHandler>> LoadTriggerAsync(
        Guid triggerId,
        string triggerName,
        string codeFilePath,
        IServiceProvider serviceProvider,
        CancellationToken cancellationToken);
}