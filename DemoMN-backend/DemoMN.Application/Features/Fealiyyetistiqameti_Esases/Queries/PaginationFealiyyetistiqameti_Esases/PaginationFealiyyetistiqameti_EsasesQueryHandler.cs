using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Fealiyyetistiqameti_Esases.DTOs.Fealiyyetistiqameti_Esas;
using AutoMapper;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Fealiyyetistiqameti_Esases.Queries.PaginationFealiyyetistiqameti_Esases;
public sealed class PaginationFealiyyetistiqameti_EsasQueryHandler(IFealiyyetistiqameti_EsasRepository repository, IMapper mapper) : IRequestHandler<PaginationFealiyyetistiqameti_EsasQuery, Result<PagedResult<Fealiyyetistiqameti_EsasDto>>>
{
    public async Task<Result<PagedResult<Fealiyyetistiqameti_EsasDto>>> Handle(PaginationFealiyyetistiqameti_EsasQuery request, CancellationToken cancellationToken)
    {
        try
        {
            var pagedEntities = await repository.GetPagedAsync(request.QueryParams, cancellationToken);
            var dtoResult = new PagedResult<Fealiyyetistiqameti_EsasDto>
            {
                Items = pagedEntities.Items.Select(x => mapper.Map<Fealiyyetistiqameti_EsasDto>(x)).ToList(),
                TotalCount = pagedEntities.TotalCount,
                PageNumber = pagedEntities.PageNumber,
                PageSize = pagedEntities.PageSize
            };
            return Result<PagedResult<Fealiyyetistiqameti_EsasDto>>.Ok(dtoResult);
        }
        catch (Exception e)
        {
            return Result<PagedResult<Fealiyyetistiqameti_EsasDto>>.Fail(e.Message);
        }
    }
}