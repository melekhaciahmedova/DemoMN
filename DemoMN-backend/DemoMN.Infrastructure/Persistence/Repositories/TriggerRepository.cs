using Microsoft.EntityFrameworkCore;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Domain.Entities;
using DemoMN.Infrastructure.Persistence.Db;

namespace DemoMN.Infrastructure.Persistence.Repositories;

public class TriggerRepository : ITriggerRepository
{
    private readonly DemoMNDbContext _context;
    private readonly DbSet<Trigger> _set;

    public TriggerRepository(DemoMNDbContext context)
    {
        _context = context;
        _set = context.Set<Trigger>();
    }

    public Task AddAsync(Trigger trigger, CancellationToken cancellationToken)
        => _set.AddAsync(trigger, cancellationToken).AsTask();

    public Task SaveAsync(CancellationToken cancellationToken)
        => _context.SaveChangesAsync(cancellationToken);

    public Task<Trigger?> GetByIdAsync(Guid id, CancellationToken cancellationToken)
        => _set.FirstOrDefaultAsync(x => x.Id == id && !x.IsDeleted, cancellationToken);

    public Task<List<Trigger>> GetActiveTriggersByEntityAsync(string entityName, string eventType, CancellationToken cancellationToken)
        => _set.Where(t => t.EntityName == entityName && t.EventType == eventType && t.IsActive && !t.IsDeleted)
            .OrderBy(t => t.ExecutionOrder).ToListAsync(cancellationToken);

    public Task<Trigger?> GetByNameAsync(string name, string entityName, string eventType, CancellationToken cancellationToken)
        => _set.FirstOrDefaultAsync(t => t.Name == name && t.EntityName == entityName && t.EventType == eventType && !t.IsDeleted, cancellationToken);

    public Task<List<Trigger>> GetAllAsync(CancellationToken cancellationToken)
        => _set.Where(t => !t.IsDeleted).OrderBy(t => t.EntityName).ThenBy(t => t.Name).ToListAsync(cancellationToken);

    public async Task<Result<bool>> DeleteAsync(Guid id, CancellationToken cancellationToken)
    {
        var trigger = await GetByIdAsync(id, cancellationToken);
        if (trigger == null) return Result<bool>.Fail("Trigger not found");
        trigger.IsDeleted = true;
        trigger.UpdatedAt = DateTime.Now;
        await SaveAsync(cancellationToken);
        return Result<bool>.Ok(true);
    }
}