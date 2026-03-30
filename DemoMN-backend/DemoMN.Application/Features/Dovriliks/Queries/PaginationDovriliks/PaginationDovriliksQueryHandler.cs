using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Dovriliks.DTOs.Dovrilik;
using AutoMapper;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Dovriliks.Queries.PaginationDovriliks;
public sealed class PaginationDovrilikQueryHandler(IDovrilikRepository repository, IMapper mapper) : IRequestHandler<PaginationDovrilikQuery, Result<PagedResult<DovrilikDto>>>
{
    public async Task<Result<PagedResult<DovrilikDto>>> Handle(PaginationDovrilikQuery request, CancellationToken cancellationToken)
    {
        try
        {
            var pagedEntities = await repository.GetPagedAsync(request.QueryParams, cancellationToken);
            var dtoResult = new PagedResult<DovrilikDto>
            {
                Items = pagedEntities.Items.Select(x => mapper.Map<DovrilikDto>(x)).ToList(),
                TotalCount = pagedEntities.TotalCount,
                PageNumber = pagedEntities.PageNumber,
                PageSize = pagedEntities.PageSize
            };
            return Result<PagedResult<DovrilikDto>>.Ok(dtoResult);
        }
        catch (Exception e)
        {
            return Result<PagedResult<DovrilikDto>>.Fail(e.Message);
        }
    }
}