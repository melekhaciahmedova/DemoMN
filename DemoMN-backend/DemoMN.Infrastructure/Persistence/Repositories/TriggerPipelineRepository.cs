using Microsoft.EntityFrameworkCore;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Domain.Entities;
using DemoMN.Infrastructure.Persistence.Db;

namespace DemoMN.Infrastructure.Persistence.Repositories;

public class TriggerPipelineRepository : ITriggerPipelineRepository
{
    private readonly DemoMNDbContext _context;
    private readonly DbSet<TriggerPipeline> _set;

    public TriggerPipelineRepository(DemoMNDbContext context)
    {
        _context = context;
        _set = context.Set<TriggerPipeline>();
    }

    public Task AddAsync(TriggerPipeline pipeline, CancellationToken cancellationToken)
        => _set.AddAsync(pipeline, cancellationToken).AsTask();

    public Task SaveAsync(CancellationToken cancellationToken)
        => _context.SaveChangesAsync(cancellationToken);

    public Task<TriggerPipeline?> GetByIdAsync(Guid id, CancellationToken cancellationToken)
        => _set.FirstOrDefaultAsync(x => x.Id == id && !x.IsDeleted, cancellationToken);

    public Task<TriggerPipeline?> GetActivePipelineByEntityAsync(string entityName, string eventType, CancellationToken cancellationToken)
        => _set.FirstOrDefaultAsync(p => p.EntityName == entityName && p.EventType == eventType && p.IsActive && !p.IsDeleted, cancellationToken);

    public Task<List<TriggerPipeline>> GetAllAsync(CancellationToken cancellationToken)
        => _set.Where(p => !p.IsDeleted).ToListAsync(cancellationToken);

    public async Task<Result<bool>> DeleteAsync(Guid id, CancellationToken cancellationToken)
    {
        var pipeline = await GetByIdAsync(id, cancellationToken);
        if (pipeline == null) return Result<bool>.Fail("Pipeline not found");
        pipeline.IsDeleted = true;
        pipeline.UpdatedAt = DateTime.Now;
        await SaveAsync(cancellationToken);
        return Result<bool>.Ok(true);
    }
}