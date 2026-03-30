using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.FerqlerNovus.DTOs.FerqlerNovu;
using AutoMapper;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.FerqlerNovus.Queries.PaginationFerqlerNovus;
public sealed class PaginationFerqlerNovuQueryHandler(IFerqlerNovuRepository repository, IMapper mapper) : IRequestHandler<PaginationFerqlerNovuQuery, Result<PagedResult<FerqlerNovuDto>>>
{
    public async Task<Result<PagedResult<FerqlerNovuDto>>> Handle(PaginationFerqlerNovuQuery request, CancellationToken cancellationToken)
    {
        try
        {
            var pagedEntities = await repository.GetPagedAsync(request.QueryParams, cancellationToken);
            var dtoResult = new PagedResult<FerqlerNovuDto>
            {
                Items = pagedEntities.Items.Select(x => mapper.Map<FerqlerNovuDto>(x)).ToList(),
                TotalCount = pagedEntities.TotalCount,
                PageNumber = pagedEntities.PageNumber,
                PageSize = pagedEntities.PageSize
            };
            return Result<PagedResult<FerqlerNovuDto>>.Ok(dtoResult);
        }
        catch (Exception e)
        {
            return Result<PagedResult<FerqlerNovuDto>>.Fail(e.Message);
        }
    }
}