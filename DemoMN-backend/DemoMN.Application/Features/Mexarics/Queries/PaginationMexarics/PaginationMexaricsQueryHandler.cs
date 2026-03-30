using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Mexarics.DTOs.Mexaric;
using AutoMapper;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Mexarics.Queries.PaginationMexarics;
public sealed class PaginationMexaricQueryHandler(IMexaricRepository repository, IMapper mapper) : IRequestHandler<PaginationMexaricQuery, Result<PagedResult<MexaricDto>>>
{
    public async Task<Result<PagedResult<MexaricDto>>> Handle(PaginationMexaricQuery request, CancellationToken cancellationToken)
    {
        try
        {
            var pagedEntities = await repository.GetPagedAsync(request.QueryParams, cancellationToken);
            var dtoResult = new PagedResult<MexaricDto>
            {
                Items = pagedEntities.Items.Select(x => mapper.Map<MexaricDto>(x)).ToList(),
                TotalCount = pagedEntities.TotalCount,
                PageNumber = pagedEntities.PageNumber,
                PageSize = pagedEntities.PageSize
            };
            return Result<PagedResult<MexaricDto>>.Ok(dtoResult);
        }
        catch (Exception e)
        {
            return Result<PagedResult<MexaricDto>>.Fail(e.Message);
        }
    }
}