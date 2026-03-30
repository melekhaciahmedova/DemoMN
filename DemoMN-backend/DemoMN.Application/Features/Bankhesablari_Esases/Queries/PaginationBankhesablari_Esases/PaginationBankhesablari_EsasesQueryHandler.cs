using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Bankhesablari_Esases.DTOs.Bankhesablari_Esas;
using AutoMapper;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Bankhesablari_Esases.Queries.PaginationBankhesablari_Esases;
public sealed class PaginationBankhesablari_EsasQueryHandler(IBankhesablari_EsasRepository repository, IMapper mapper) : IRequestHandler<PaginationBankhesablari_EsasQuery, Result<PagedResult<Bankhesablari_EsasDto>>>
{
    public async Task<Result<PagedResult<Bankhesablari_EsasDto>>> Handle(PaginationBankhesablari_EsasQuery request, CancellationToken cancellationToken)
    {
        try
        {
            var pagedEntities = await repository.GetPagedAsync(request.QueryParams, cancellationToken);
            var dtoResult = new PagedResult<Bankhesablari_EsasDto>
            {
                Items = pagedEntities.Items.Select(x => mapper.Map<Bankhesablari_EsasDto>(x)).ToList(),
                TotalCount = pagedEntities.TotalCount,
                PageNumber = pagedEntities.PageNumber,
                PageSize = pagedEntities.PageSize
            };
            return Result<PagedResult<Bankhesablari_EsasDto>>.Ok(dtoResult);
        }
        catch (Exception e)
        {
            return Result<PagedResult<Bankhesablari_EsasDto>>.Fail(e.Message);
        }
    }
}