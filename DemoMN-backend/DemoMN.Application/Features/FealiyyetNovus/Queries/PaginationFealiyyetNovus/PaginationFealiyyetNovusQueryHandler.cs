using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.FealiyyetNovus.DTOs.FealiyyetNovu;
using AutoMapper;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.FealiyyetNovus.Queries.PaginationFealiyyetNovus;
public sealed class PaginationFealiyyetNovuQueryHandler(IFealiyyetNovuRepository repository, IMapper mapper) : IRequestHandler<PaginationFealiyyetNovuQuery, Result<PagedResult<FealiyyetNovuDto>>>
{
    public async Task<Result<PagedResult<FealiyyetNovuDto>>> Handle(PaginationFealiyyetNovuQuery request, CancellationToken cancellationToken)
    {
        try
        {
            var pagedEntities = await repository.GetPagedAsync(request.QueryParams, cancellationToken);
            var dtoResult = new PagedResult<FealiyyetNovuDto>
            {
                Items = pagedEntities.Items.Select(x => mapper.Map<FealiyyetNovuDto>(x)).ToList(),
                TotalCount = pagedEntities.TotalCount,
                PageNumber = pagedEntities.PageNumber,
                PageSize = pagedEntities.PageSize
            };
            return Result<PagedResult<FealiyyetNovuDto>>.Ok(dtoResult);
        }
        catch (Exception e)
        {
            return Result<PagedResult<FealiyyetNovuDto>>.Fail(e.Message);
        }
    }
}