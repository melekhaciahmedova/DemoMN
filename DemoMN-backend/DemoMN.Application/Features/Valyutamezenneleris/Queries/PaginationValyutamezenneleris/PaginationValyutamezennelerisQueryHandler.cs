using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Valyutamezenneleris.DTOs.Valyutamezenneleri;
using AutoMapper;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Valyutamezenneleris.Queries.PaginationValyutamezenneleris;
public sealed class PaginationValyutamezenneleriQueryHandler(IValyutamezenneleriRepository repository, IMapper mapper) : IRequestHandler<PaginationValyutamezenneleriQuery, Result<PagedResult<ValyutamezenneleriDto>>>
{
    public async Task<Result<PagedResult<ValyutamezenneleriDto>>> Handle(PaginationValyutamezenneleriQuery request, CancellationToken cancellationToken)
    {
        try
        {
            var pagedEntities = await repository.GetPagedAsync(request.QueryParams, cancellationToken);
            var dtoResult = new PagedResult<ValyutamezenneleriDto>
            {
                Items = pagedEntities.Items.Select(x => mapper.Map<ValyutamezenneleriDto>(x)).ToList(),
                TotalCount = pagedEntities.TotalCount,
                PageNumber = pagedEntities.PageNumber,
                PageSize = pagedEntities.PageSize
            };
            return Result<PagedResult<ValyutamezenneleriDto>>.Ok(dtoResult);
        }
        catch (Exception e)
        {
            return Result<PagedResult<ValyutamezenneleriDto>>.Fail(e.Message);
        }
    }
}