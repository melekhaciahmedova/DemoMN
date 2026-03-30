using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Catalog69c965fb035ef67479d606ca_Esases.DTOs.Catalog69c965fb035ef67479d606ca_Esas;
using AutoMapper;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Catalog69c965fb035ef67479d606ca_Esases.Queries.PaginationCatalog69c965fb035ef67479d606ca_Esases;
public sealed class PaginationCatalog69c965fb035ef67479d606ca_EsasQueryHandler(ICatalog69c965fb035ef67479d606ca_EsasRepository repository, IMapper mapper) : IRequestHandler<PaginationCatalog69c965fb035ef67479d606ca_EsasQuery, Result<PagedResult<Catalog69c965fb035ef67479d606ca_EsasDto>>>
{
    public async Task<Result<PagedResult<Catalog69c965fb035ef67479d606ca_EsasDto>>> Handle(PaginationCatalog69c965fb035ef67479d606ca_EsasQuery request, CancellationToken cancellationToken)
    {
        try
        {
            var pagedEntities = await repository.GetPagedAsync(request.QueryParams, cancellationToken);
            var dtoResult = new PagedResult<Catalog69c965fb035ef67479d606ca_EsasDto>
            {
                Items = pagedEntities.Items.Select(x => mapper.Map<Catalog69c965fb035ef67479d606ca_EsasDto>(x)).ToList(),
                TotalCount = pagedEntities.TotalCount,
                PageNumber = pagedEntities.PageNumber,
                PageSize = pagedEntities.PageSize
            };
            return Result<PagedResult<Catalog69c965fb035ef67479d606ca_EsasDto>>.Ok(dtoResult);
        }
        catch (Exception e)
        {
            return Result<PagedResult<Catalog69c965fb035ef67479d606ca_EsasDto>>.Fail(e.Message);
        }
    }
}