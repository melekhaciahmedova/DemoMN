using DemoMN.Domain.Entities;
using DemoMN.Application.Common.BaseGenerics;

namespace DemoMN.Application.Common.Interfaces.Repositories;

public interface ITriggerRepository
{
    Task AddAsync(Trigger trigger, CancellationToken cancellationToken);
    Task SaveAsync(CancellationToken cancellationToken);
    Task<Trigger?> GetByIdAsync(Guid id, CancellationToken cancellationToken);
    Task<List<Trigger>> GetActiveTriggersByEntityAsync(string entityName, string eventType, CancellationToken cancellationToken);
    Task<Result<bool>> DeleteAsync(Guid id, CancellationToken cancellationToken);
    Task<Trigger?> GetByNameAsync(string name, string entityName, string eventType, CancellationToken cancellationToken);
    Task<List<Trigger>> GetAllAsync(CancellationToken cancellationToken);
}