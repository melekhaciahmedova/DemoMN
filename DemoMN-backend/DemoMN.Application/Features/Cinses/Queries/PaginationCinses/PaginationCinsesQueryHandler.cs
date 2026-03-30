using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Cinses.DTOs.Cins;
using AutoMapper;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Cinses.Queries.PaginationCinses;
public sealed class PaginationCinsQueryHandler(ICinsRepository repository, IMapper mapper) : IRequestHandler<PaginationCinsQuery, Result<PagedResult<CinsDto>>>
{
    public async Task<Result<PagedResult<CinsDto>>> Handle(PaginationCinsQuery request, CancellationToken cancellationToken)
    {
        try
        {
            var pagedEntities = await repository.GetPagedAsync(request.QueryParams, cancellationToken);
            var dtoResult = new PagedResult<CinsDto>
            {
                Items = pagedEntities.Items.Select(x => mapper.Map<CinsDto>(x)).ToList(),
                TotalCount = pagedEntities.TotalCount,
                PageNumber = pagedEntities.PageNumber,
                PageSize = pagedEntities.PageSize
            };
            return Result<PagedResult<CinsDto>>.Ok(dtoResult);
        }
        catch (Exception e)
        {
            return Result<PagedResult<CinsDto>>.Fail(e.Message);
        }
    }
}