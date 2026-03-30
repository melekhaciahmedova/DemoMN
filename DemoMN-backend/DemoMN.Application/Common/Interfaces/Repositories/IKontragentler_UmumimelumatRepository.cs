using System.Linq;
using System.Linq.Expressions;
using DemoMN.Domain.Entities;
using DemoMN.Application.Common.BaseGenerics;
using System.Collections.Generic;

namespace DemoMN.Application.Common.Interfaces.Repositories
{
    public interface IKontragentler_UmumimelumatRepository
    {
        Task AddAsync(Kontragentler_Umumimelumat entity, CancellationToken ct);
        Task AddRangeAsync(IEnumerable<Kontragentler_Umumimelumat> entities, CancellationToken ct);
        Task<Kontragentler_Umumimelumat?> GetByIdAsync(Guid id, bool isTracking = false, CancellationToken ct = default);
        Task<bool> DeleteAsync(Guid id, CancellationToken ct);
        Task<PagedResult<Kontragentler_Umumimelumat>> GetPagedAsync(QueryParams queryParams, CancellationToken ct);
        Task<int> SaveAsync(CancellationToken ct);
        Task<object?> GetCustomByIdAsync(Guid id, string fields, CancellationToken ct);
        Task<PagedResult<object>> GetCustomPagedAsync(QueryParams queryParams, string fields, CancellationToken ct);
        Task<List<Kontragentler_Umumimelumat>> GetByIdsAsync(IEnumerable<Guid> ids, CancellationToken ct);
        Task<int> BulkDeleteAsync(IEnumerable<Guid> ids, CancellationToken ct);
    }
}