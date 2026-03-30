using System.Linq;
using System.Linq.Expressions;
using DemoMN.Domain.Entities;
using DemoMN.Application.Common.BaseGenerics;
using System.Collections.Generic;

namespace DemoMN.Application.Common.Interfaces.Repositories
{
    public interface ICatalog69c965fb035ef67479d606ca_EsasRepository
    {
        Task AddAsync(Catalog69c965fb035ef67479d606ca_Esas entity, CancellationToken ct);
        Task AddRangeAsync(IEnumerable<Catalog69c965fb035ef67479d606ca_Esas> entities, CancellationToken ct);
        Task<Catalog69c965fb035ef67479d606ca_Esas?> GetByIdAsync(Guid id, bool isTracking = false, CancellationToken ct = default);
        Task<bool> DeleteAsync(Guid id, CancellationToken ct);
        Task<PagedResult<Catalog69c965fb035ef67479d606ca_Esas>> GetPagedAsync(QueryParams queryParams, CancellationToken ct);
        Task<int> SaveAsync(CancellationToken ct);
        Task<object?> GetCustomByIdAsync(Guid id, string fields, CancellationToken ct);
        Task<PagedResult<object>> GetCustomPagedAsync(QueryParams queryParams, string fields, CancellationToken ct);
        Task<List<Catalog69c965fb035ef67479d606ca_Esas>> GetByIdsAsync(IEnumerable<Guid> ids, CancellationToken ct);
        Task<int> BulkDeleteAsync(IEnumerable<Guid> ids, CancellationToken ct);
    }
}