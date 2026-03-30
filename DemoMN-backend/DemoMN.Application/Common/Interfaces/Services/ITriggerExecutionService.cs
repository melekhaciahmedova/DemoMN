using DemoMN.Application.Common.BaseGenerics;

namespace DemoMN.Application.Common.Interfaces.Services;

public interface ITriggerExecutionService
{
    Task<Result<bool>> ExecuteTriggersAsync(
        string entityName,
        string eventType,
        object entity,
        Microsoft.EntityFrameworkCore.ChangeTracking.EntityEntry? entityEntry,
        CancellationToken cancellationToken);
}