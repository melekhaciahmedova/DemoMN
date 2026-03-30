using System.Linq;
using System.Linq.Expressions;
using DemoMN.Domain.Entities;
using DemoMN.Application.Common.BaseGenerics;
using System.Collections.Generic;

namespace DemoMN.Application.Common.Interfaces.Repositories
{
    public interface ISenedlerintesdiqlenmesimarsrutu_ModalFormRepository
    {
        Task AddAsync(Senedlerintesdiqlenmesimarsrutu_ModalForm entity, CancellationToken ct);
        Task AddRangeAsync(IEnumerable<Senedlerintesdiqlenmesimarsrutu_ModalForm> entities, CancellationToken ct);
        Task<Senedlerintesdiqlenmesimarsrutu_ModalForm?> GetByIdAsync(Guid id, bool isTracking = false, CancellationToken ct = default);
        Task<bool> DeleteAsync(Guid id, CancellationToken ct);
        Task<PagedResult<Senedlerintesdiqlenmesimarsrutu_ModalForm>> GetPagedAsync(QueryParams queryParams, CancellationToken ct);
        Task<int> SaveAsync(CancellationToken ct);
        Task<object?> GetCustomByIdAsync(Guid id, string fields, CancellationToken ct);
        Task<PagedResult<object>> GetCustomPagedAsync(QueryParams queryParams, string fields, CancellationToken ct);
        Task<List<Senedlerintesdiqlenmesimarsrutu_ModalForm>> GetByIdsAsync(IEnumerable<Guid> ids, CancellationToken ct);
        Task<int> BulkDeleteAsync(IEnumerable<Guid> ids, CancellationToken ct);
    }
}