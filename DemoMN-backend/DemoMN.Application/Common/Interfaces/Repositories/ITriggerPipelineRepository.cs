using DemoMN.Domain.Entities;
using DemoMN.Application.Common.BaseGenerics;

namespace DemoMN.Application.Common.Interfaces.Repositories;

public interface ITriggerPipelineRepository
{
    Task AddAsync(TriggerPipeline pipeline, CancellationToken cancellationToken);
    Task SaveAsync(CancellationToken cancellationToken);
    Task<TriggerPipeline?> GetByIdAsync(Guid id, CancellationToken cancellationToken);
    Task<TriggerPipeline?> GetActivePipelineByEntityAsync(string entityName, string eventType, CancellationToken cancellationToken);
    Task<List<TriggerPipeline>> GetAllAsync(CancellationToken cancellationToken);
    Task<Result<bool>> DeleteAsync(Guid id, CancellationToken cancellationToken);
}