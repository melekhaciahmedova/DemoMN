using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Common.Interfaces.Repositories
{
    public interface IHerbiUcotKateqoriyasiRepository
    {
        Task<PagedResult<HerbiUcotKateqoriyasi>> GetPagedAsync(QueryParams queryParams, CancellationToken ct);
        Task<PagedResult<object>> GetCustomPagedAsync(QueryParams queryParams, string fields, CancellationToken ct);
        Task<object?> GetCustomByIdAsync(Guid id, string fields, CancellationToken ct);
    }
}