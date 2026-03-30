using System.Linq;
using System.Linq.Expressions;
using DemoMN.Domain.Entities;
using DemoMN.Application.Common.BaseGenerics;
using System.Collections.Generic;

namespace DemoMN.Application.Common.Interfaces.Repositories
{
    public interface IFiliallar_Repository
    {
        Task AddAsync(Filiallar_ entity, CancellationToken ct);
        Task AddRangeAsync(IEnumerable<Filiallar_> entities, CancellationToken ct);
        Task<Filiallar_?> GetByIdAsync(Guid id, bool isTracking = false, CancellationToken ct = default);
        Task<bool> DeleteAsync(Guid id, CancellationToken ct);
        Task<PagedResult<Filiallar_>> GetPagedAsync(QueryParams queryParams, CancellationToken ct);
        Task<int> SaveAsync(CancellationToken ct);
        Task<object?> GetCustomByIdAsync(Guid id, string fields, CancellationToken ct);
        Task<PagedResult<object>> GetCustomPagedAsync(QueryParams queryParams, string fields, CancellationToken ct);
        Task<List<Filiallar_>> GetByIdsAsync(IEnumerable<Guid> ids, CancellationToken ct);
        Task<int> BulkDeleteAsync(IEnumerable<Guid> ids, CancellationToken ct);
    }
}