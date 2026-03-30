using Microsoft.EntityFrameworkCore.ChangeTracking;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Models;

namespace DemoMN.Application.Common.Interfaces.Services;

public interface ITriggerHandler
{
    string TriggerName { get; }
    string EntityName { get; }
    string EventType { get; }

    Task<Result<bool>> ExecuteAsync(object entity, EntityEntry? entityEntry, CancellationToken cancellationToken);

    async Task<Result<Dictionary<string, object?>>> ExecuteWithContextAsync(
        object entity,
        EntityEntry? entityEntry,
        TriggerContext context,
        CancellationToken cancellationToken)
    {
        var result = await ExecuteAsync(entity, entityEntry, cancellationToken);
        if (result.Success)
            return Result<Dictionary<string, object?>>.Ok(
                new Dictionary<string, object?>(), result.Message);
        return Result<Dictionary<string, object?>>.Fail(result.Message ?? "Trigger execution failed");
    }
}