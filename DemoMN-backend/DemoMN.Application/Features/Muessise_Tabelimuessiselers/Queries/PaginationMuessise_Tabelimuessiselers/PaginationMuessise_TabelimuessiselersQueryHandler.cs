using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Muessise_Tabelimuessiselers.DTOs.Muessise_Tabelimuessiseler;
using AutoMapper;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Muessise_Tabelimuessiselers.Queries.PaginationMuessise_Tabelimuessiselers;
public sealed class PaginationMuessise_TabelimuessiselerQueryHandler(IMuessise_TabelimuessiselerRepository repository, IMapper mapper) : IRequestHandler<PaginationMuessise_TabelimuessiselerQuery, Result<PagedResult<Muessise_TabelimuessiselerDto>>>
{
    public async Task<Result<PagedResult<Muessise_TabelimuessiselerDto>>> Handle(PaginationMuessise_TabelimuessiselerQuery request, CancellationToken cancellationToken)
    {
        try
        {
            var pagedEntities = await repository.GetPagedAsync(request.QueryParams, cancellationToken);
            var dtoResult = new PagedResult<Muessise_TabelimuessiselerDto>
            {
                Items = pagedEntities.Items.Select(x => mapper.Map<Muessise_TabelimuessiselerDto>(x)).ToList(),
                TotalCount = pagedEntities.TotalCount,
                PageNumber = pagedEntities.PageNumber,
                PageSize = pagedEntities.PageSize
            };
            return Result<PagedResult<Muessise_TabelimuessiselerDto>>.Ok(dtoResult);
        }
        catch (Exception e)
        {
            return Result<PagedResult<Muessise_TabelimuessiselerDto>>.Fail(e.Message);
        }
    }
}