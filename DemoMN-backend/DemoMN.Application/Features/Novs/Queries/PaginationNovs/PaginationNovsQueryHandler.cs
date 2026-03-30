using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Novs.DTOs.Nov;
using AutoMapper;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Novs.Queries.PaginationNovs;
public sealed class PaginationNovQueryHandler(INovRepository repository, IMapper mapper) : IRequestHandler<PaginationNovQuery, Result<PagedResult<NovDto>>>
{
    public async Task<Result<PagedResult<NovDto>>> Handle(PaginationNovQuery request, CancellationToken cancellationToken)
    {
        try
        {
            var pagedEntities = await repository.GetPagedAsync(request.QueryParams, cancellationToken);
            var dtoResult = new PagedResult<NovDto>
            {
                Items = pagedEntities.Items.Select(x => mapper.Map<NovDto>(x)).ToList(),
                TotalCount = pagedEntities.TotalCount,
                PageNumber = pagedEntities.PageNumber,
                PageSize = pagedEntities.PageSize
            };
            return Result<PagedResult<NovDto>>.Ok(dtoResult);
        }
        catch (Exception e)
        {
            return Result<PagedResult<NovDto>>.Fail(e.Message);
        }
    }
}