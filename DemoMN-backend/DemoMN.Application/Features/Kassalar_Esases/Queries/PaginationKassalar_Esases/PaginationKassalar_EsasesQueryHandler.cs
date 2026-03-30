using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Kassalar_Esases.DTOs.Kassalar_Esas;
using AutoMapper;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Kassalar_Esases.Queries.PaginationKassalar_Esases;
public sealed class PaginationKassalar_EsasQueryHandler(IKassalar_EsasRepository repository, IMapper mapper) : IRequestHandler<PaginationKassalar_EsasQuery, Result<PagedResult<Kassalar_EsasDto>>>
{
    public async Task<Result<PagedResult<Kassalar_EsasDto>>> Handle(PaginationKassalar_EsasQuery request, CancellationToken cancellationToken)
    {
        try
        {
            var pagedEntities = await repository.GetPagedAsync(request.QueryParams, cancellationToken);
            var dtoResult = new PagedResult<Kassalar_EsasDto>
            {
                Items = pagedEntities.Items.Select(x => mapper.Map<Kassalar_EsasDto>(x)).ToList(),
                TotalCount = pagedEntities.TotalCount,
                PageNumber = pagedEntities.PageNumber,
                PageSize = pagedEntities.PageSize
            };
            return Result<PagedResult<Kassalar_EsasDto>>.Ok(dtoResult);
        }
        catch (Exception e)
        {
            return Result<PagedResult<Kassalar_EsasDto>>.Fail(e.Message);
        }
    }
}