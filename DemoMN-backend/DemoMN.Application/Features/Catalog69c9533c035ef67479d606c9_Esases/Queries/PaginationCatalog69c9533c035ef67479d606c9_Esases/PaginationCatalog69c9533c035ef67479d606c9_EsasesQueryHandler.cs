using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Catalog69c9533c035ef67479d606c9_Esases.DTOs.Catalog69c9533c035ef67479d606c9_Esas;
using AutoMapper;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Catalog69c9533c035ef67479d606c9_Esases.Queries.PaginationCatalog69c9533c035ef67479d606c9_Esases;
public sealed class PaginationCatalog69c9533c035ef67479d606c9_EsasQueryHandler(ICatalog69c9533c035ef67479d606c9_EsasRepository repository, IMapper mapper) : IRequestHandler<PaginationCatalog69c9533c035ef67479d606c9_EsasQuery, Result<PagedResult<Catalog69c9533c035ef67479d606c9_EsasDto>>>
{
    public async Task<Result<PagedResult<Catalog69c9533c035ef67479d606c9_EsasDto>>> Handle(PaginationCatalog69c9533c035ef67479d606c9_EsasQuery request, CancellationToken cancellationToken)
    {
        try
        {
            var pagedEntities = await repository.GetPagedAsync(request.QueryParams, cancellationToken);
            var dtoResult = new PagedResult<Catalog69c9533c035ef67479d606c9_EsasDto>
            {
                Items = pagedEntities.Items.Select(x => mapper.Map<Catalog69c9533c035ef67479d606c9_EsasDto>(x)).ToList(),
                TotalCount = pagedEntities.TotalCount,
                PageNumber = pagedEntities.PageNumber,
                PageSize = pagedEntities.PageSize
            };
            return Result<PagedResult<Catalog69c9533c035ef67479d606c9_EsasDto>>.Ok(dtoResult);
        }
        catch (Exception e)
        {
            return Result<PagedResult<Catalog69c9533c035ef67479d606c9_EsasDto>>.Fail(e.Message);
        }
    }
}