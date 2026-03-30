using Microsoft.EntityFrameworkCore;
using Generator.TableComponent.Entities;
using Generator.TableComponent.Extensions;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Domain.Entities;
using DemoMN.Infrastructure.Persistence.Db;
using DemoMN.Application.Common.Interfaces.Repositories;
using PagedResultObject = DemoMN.Application.Common.BaseGenerics.PagedResult<object>;

namespace DemoMN.Infrastructure.Persistence.Repositories;
public class TeskilatiHuquqiFormalarRepository : ITeskilatiHuquqiFormalarRepository
{
    private readonly DbSet<TeskilatiHuquqiFormalar> _set;
    private readonly GetQueryHelper _getQueryHelper;
    public TeskilatiHuquqiFormalarRepository(DemoMNDbContext context, GetQueryHelper getQueryHelper)
    {
        _getQueryHelper = getQueryHelper;
        _set = context.Set<TeskilatiHuquqiFormalar>();
    }

    // ✅ GET PAGED
    public virtual async Task<PagedResult<TeskilatiHuquqiFormalar>> GetPagedAsync(QueryParams queryParams, CancellationToken ct)
    {
        IQueryable<TeskilatiHuquqiFormalar> query = _set.AsNoTracking().Include(x => x.Catalog69c965fb035ef67479d606ca_Esases);
        query = (IQueryable<TeskilatiHuquqiFormalar>)await _getQueryHelper.Filter(query, queryParams.Filters, "TeskilatiHuquqiFormalars");
        query = (IQueryable<TeskilatiHuquqiFormalar>)await _getQueryHelper.Sort(query, queryParams.Desc, queryParams.SortBy ?? "Value");
        var totalCount = await query.CountAsync(ct);
        var pageNumber = queryParams.PageNumber <= 0 ? 1 : queryParams.PageNumber;
        var pageSize = queryParams.PageSize <= 0 ? 10 : queryParams.PageSize;
        var entities = await query.Skip((pageNumber - 1) * pageSize).Take(pageSize).ToListAsync(ct);
        return new PagedResult<TeskilatiHuquqiFormalar>
        {
            Items = entities,
            TotalCount = totalCount,
            PageNumber = pageNumber,
            PageSize = pageSize
        };
    }

    public virtual async Task<PagedResultObject> GetCustomPagedAsync(QueryParams queryParams, string fields, CancellationToken ct)
    {
        var paginationResult = await _getQueryHelper.GetPaged(new TableQueryRequest() { InitialFilter = false, TableId = "TeskilatiHuquqiFormalars", Columns = fields, Filters = queryParams.Filters, Pagination = new PaginationRequest() { Page = queryParams.PageNumber, Take = queryParams.PageSize }, SortBy = "Value", SortDirection = queryParams.Desc });
        var data = new PagedResult<object>
        {
            Items = paginationResult.Items,
            TotalCount = paginationResult.TotalCount,
            PageNumber = queryParams.PageNumber,
            PageSize = queryParams.PageSize
        };
        return data;
    }

    public virtual async Task<object?> GetCustomByIdAsync(Guid id, string fields, CancellationToken ct)
    {
        return await _getQueryHelper.GetById("TeskilatiHuquqiFormalars", id, fields, ct);
    }
}