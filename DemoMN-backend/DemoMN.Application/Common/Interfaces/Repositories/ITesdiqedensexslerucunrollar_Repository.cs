using System.Linq;
using System.Linq.Expressions;
using DemoMN.Domain.Entities;
using DemoMN.Application.Common.BaseGenerics;
using System.Collections.Generic;

namespace DemoMN.Application.Common.Interfaces.Repositories
{
    public interface ITesdiqedensexslerucunrollar_Repository
    {
        Task AddAsync(Tesdiqedensexslerucunrollar_ entity, CancellationToken ct);
        Task AddRangeAsync(IEnumerable<Tesdiqedensexslerucunrollar_> entities, CancellationToken ct);
        Task<Tesdiqedensexslerucunrollar_?> GetByIdAsync(Guid id, bool isTracking = false, CancellationToken ct = default);
        Task<bool> DeleteAsync(Guid id, CancellationToken ct);
        Task<PagedResult<Tesdiqedensexslerucunrollar_>> GetPagedAsync(QueryParams queryParams, CancellationToken ct);
        Task<int> SaveAsync(CancellationToken ct);
        Task<object?> GetCustomByIdAsync(Guid id, string fields, CancellationToken ct);
        Task<PagedResult<object>> GetCustomPagedAsync(QueryParams queryParams, string fields, CancellationToken ct);
        Task<List<Tesdiqedensexslerucunrollar_>> GetByIdsAsync(IEnumerable<Guid> ids, CancellationToken ct);
        Task<int> BulkDeleteAsync(IEnumerable<Guid> ids, CancellationToken ct);
    }
}