using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Vezifeler_Esases.DTOs.Vezifeler_Esas;
using AutoMapper;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Vezifeler_Esases.Queries.PaginationVezifeler_Esases;
public sealed class PaginationVezifeler_EsasQueryHandler(IVezifeler_EsasRepository repository, IMapper mapper) : IRequestHandler<PaginationVezifeler_EsasQuery, Result<PagedResult<Vezifeler_EsasDto>>>
{
    public async Task<Result<PagedResult<Vezifeler_EsasDto>>> Handle(PaginationVezifeler_EsasQuery request, CancellationToken cancellationToken)
    {
        try
        {
            var pagedEntities = await repository.GetPagedAsync(request.QueryParams, cancellationToken);
            var dtoResult = new PagedResult<Vezifeler_EsasDto>
            {
                Items = pagedEntities.Items.Select(x => mapper.Map<Vezifeler_EsasDto>(x)).ToList(),
                TotalCount = pagedEntities.TotalCount,
                PageNumber = pagedEntities.PageNumber,
                PageSize = pagedEntities.PageSize
            };
            return Result<PagedResult<Vezifeler_EsasDto>>.Ok(dtoResult);
        }
        catch (Exception e)
        {
            return Result<PagedResult<Vezifeler_EsasDto>>.Fail(e.Message);
        }
    }
}