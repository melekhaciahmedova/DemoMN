using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Teserrufatemeliyyatlari_Esases.DTOs.Teserrufatemeliyyatlari_Esas;
using AutoMapper;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Teserrufatemeliyyatlari_Esases.Queries.PaginationTeserrufatemeliyyatlari_Esases;
public sealed class PaginationTeserrufatemeliyyatlari_EsasQueryHandler(ITeserrufatemeliyyatlari_EsasRepository repository, IMapper mapper) : IRequestHandler<PaginationTeserrufatemeliyyatlari_EsasQuery, Result<PagedResult<Teserrufatemeliyyatlari_EsasDto>>>
{
    public async Task<Result<PagedResult<Teserrufatemeliyyatlari_EsasDto>>> Handle(PaginationTeserrufatemeliyyatlari_EsasQuery request, CancellationToken cancellationToken)
    {
        try
        {
            var pagedEntities = await repository.GetPagedAsync(request.QueryParams, cancellationToken);
            var dtoResult = new PagedResult<Teserrufatemeliyyatlari_EsasDto>
            {
                Items = pagedEntities.Items.Select(x => mapper.Map<Teserrufatemeliyyatlari_EsasDto>(x)).ToList(),
                TotalCount = pagedEntities.TotalCount,
                PageNumber = pagedEntities.PageNumber,
                PageSize = pagedEntities.PageSize
            };
            return Result<PagedResult<Teserrufatemeliyyatlari_EsasDto>>.Ok(dtoResult);
        }
        catch (Exception e)
        {
            return Result<PagedResult<Teserrufatemeliyyatlari_EsasDto>>.Fail(e.Message);
        }
    }
}