using System.Linq;
using System.Collections.Generic;
using Microsoft.EntityFrameworkCore;
using Generator.TableComponent.Entities;
using Generator.TableComponent.Extensions;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Domain.Entities;
using DemoMN.Infrastructure.Persistence.Db;
using DemoMN.Application.Common.Interfaces.Repositories;
using PagedResultObject = DemoMN.Application.Common.BaseGenerics.PagedResult<object>;

namespace DemoMN.Infrastructure.Persistence.Repositories;
public class Tesnifatkodununkateqoriyasi_Repository : ITesnifatkodununkateqoriyasi_Repository
{
    private readonly DemoMNDbContext _context;
    private readonly DbSet<Tesnifatkodununkateqoriyasi_> _set;
    private readonly GetQueryHelper _getQueryHelper;
    public Tesnifatkodununkateqoriyasi_Repository(DemoMNDbContext context, GetQueryHelper getQueryHelper)
    {
        _context = context;
        _getQueryHelper = getQueryHelper;
        _set = context.Set<Tesnifatkodununkateqoriyasi_>();
    }

    public async Task AddAsync(Tesnifatkodununkateqoriyasi_ entity, CancellationToken ct) => await _set.AddAsync(entity, ct);
    public async Task AddRangeAsync(IEnumerable<Tesnifatkodununkateqoriyasi_> entities, CancellationToken ct) => await _set.AddRangeAsync(entities, ct);
    public async Task<List<Tesnifatkodununkateqoriyasi_>> GetByIdsAsync(IEnumerable<Guid> ids, CancellationToken ct) => await _set.Where(x => ids.Contains(x.Id) && !x.IsDeleted).ToListAsync(ct);
    public async Task<Tesnifatkodununkateqoriyasi_?> GetByIdAsync(Guid id, bool isTracking = false, CancellationToken ct = default)
    {
        IQueryable<Tesnifatkodununkateqoriyasi_> q = isTracking ? _set.Include(x => x.Teserrufatemeliyyatlari_Esases) : _set.AsNoTracking().Include(x => x.Teserrufatemeliyyatlari_Esases);
        return await q.FirstOrDefaultAsync(x => x.Id == id && !x.IsDeleted, ct);
    }

    // ✅ GET PAGED
    public virtual async Task<PagedResult<Tesnifatkodununkateqoriyasi_>> GetPagedAsync(QueryParams queryParams, CancellationToken ct)
    {
        IQueryable<Tesnifatkodununkateqoriyasi_> query = _set.AsNoTracking().Where(x => !x.IsDeleted).Include(x => x.Teserrufatemeliyyatlari_Esases);
        query = (IQueryable<Tesnifatkodununkateqoriyasi_>)await _getQueryHelper.Filter(query, queryParams.Filters, "Tesnifatkodununkateqoriyasi_s");
        query = (IQueryable<Tesnifatkodununkateqoriyasi_>)await _getQueryHelper.Sort(query, queryParams.Desc, queryParams.SortBy ?? "CreatedAt");
        var totalCount = await query.CountAsync(ct);
        var pageNumber = queryParams.PageNumber <= 0 ? 1 : queryParams.PageNumber;
        var pageSize = queryParams.PageSize <= 0 ? 10 : queryParams.PageSize;
        var entities = await query.Skip((pageNumber - 1) * pageSize).Take(pageSize).ToListAsync(ct);
        return new PagedResult<Tesnifatkodununkateqoriyasi_>
        {
            Items = entities,
            TotalCount = totalCount,
            PageNumber = pageNumber,
            PageSize = pageSize
        };
    }

    // ✅ DELETE (soft delete)
    public virtual async Task<bool> DeleteAsync(Guid id, CancellationToken ct)
    {
        var entity = await _set.FirstOrDefaultAsync(x => x.Id == id, ct);
        if (entity is null)
            return false;
        entity.IsDeleted = true;
        entity.UpdatedAt = DateTime.Now;
        await _context.SaveChangesAsync(ct);
        return true;
    }

    public virtual async Task<int> BulkDeleteAsync(IEnumerable<Guid> ids, CancellationToken ct)
    {
        var idList = ids.Where(x => x != null).Distinct().ToList();
        if (idList.Count == 0)
            return 0;
        var entities = await _set.Where(x => idList.Contains(x.Id) && !x.IsDeleted).ToListAsync(ct);
        if (entities.Count == 0)
            return 0;
        foreach (var entity in entities)
        {
            entity.IsDeleted = true;
            entity.UpdatedAt = DateTime.Now;
        }

        return await _context.SaveChangesAsync(ct);
    }

    public Task<int> SaveAsync(CancellationToken ct) => _context.SaveChangesAsync(ct);
    public virtual async Task<object?> GetCustomByIdAsync(Guid id, string fields, CancellationToken ct)
    {
        return await _getQueryHelper.GetById("Tesnifatkodununkateqoriyasi_s", id, fields, ct);
    }

    public virtual async Task<PagedResultObject> GetCustomPagedAsync(QueryParams queryParams, string fields, CancellationToken ct)
    {
        var paginationResult = await _getQueryHelper.GetPaged(new TableQueryRequest() { InitialFilter = false, TableId = "Tesnifatkodununkateqoriyasi_s", Columns = fields, Filters = queryParams.Filters, Pagination = new PaginationRequest() { Page = queryParams.PageNumber, Take = queryParams.PageSize }, SortBy = queryParams.SortBy, SortDirection = queryParams.Desc });
        var data = new PagedResult<object>
        {
            Items = paginationResult.Items,
            TotalCount = paginationResult.TotalCount,
            PageNumber = queryParams.PageNumber,
            PageSize = queryParams.PageSize
        };
        return data;
    }
}