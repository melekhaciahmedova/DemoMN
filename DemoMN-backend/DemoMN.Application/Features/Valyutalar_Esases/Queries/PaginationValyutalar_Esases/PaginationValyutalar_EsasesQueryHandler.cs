using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Valyutalar_Esases.DTOs.Valyutalar_Esas;
using AutoMapper;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Valyutalar_Esases.Queries.PaginationValyutalar_Esases;
public sealed class PaginationValyutalar_EsasQueryHandler(IValyutalar_EsasRepository repository, IMapper mapper) : IRequestHandler<PaginationValyutalar_EsasQuery, Result<PagedResult<Valyutalar_EsasDto>>>
{
    public async Task<Result<PagedResult<Valyutalar_EsasDto>>> Handle(PaginationValyutalar_EsasQuery request, CancellationToken cancellationToken)
    {
        try
        {
            var pagedEntities = await repository.GetPagedAsync(request.QueryParams, cancellationToken);
            var dtoResult = new PagedResult<Valyutalar_EsasDto>
            {
                Items = pagedEntities.Items.Select(x => mapper.Map<Valyutalar_EsasDto>(x)).ToList(),
                TotalCount = pagedEntities.TotalCount,
                PageNumber = pagedEntities.PageNumber,
                PageSize = pagedEntities.PageSize
            };
            return Result<PagedResult<Valyutalar_EsasDto>>.Ok(dtoResult);
        }
        catch (Exception e)
        {
            return Result<PagedResult<Valyutalar_EsasDto>>.Fail(e.Message);
        }
    }
}