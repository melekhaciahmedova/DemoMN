using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.HerbiUcotKateqoriyasis.DTOs.HerbiUcotKateqoriyasi;
using AutoMapper;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.HerbiUcotKateqoriyasis.Queries.PaginationHerbiUcotKateqoriyasis;
public sealed class PaginationHerbiUcotKateqoriyasiQueryHandler(IHerbiUcotKateqoriyasiRepository repository, IMapper mapper) : IRequestHandler<PaginationHerbiUcotKateqoriyasiQuery, Result<PagedResult<HerbiUcotKateqoriyasiDto>>>
{
    public async Task<Result<PagedResult<HerbiUcotKateqoriyasiDto>>> Handle(PaginationHerbiUcotKateqoriyasiQuery request, CancellationToken cancellationToken)
    {
        try
        {
            var pagedEntities = await repository.GetPagedAsync(request.QueryParams, cancellationToken);
            var dtoResult = new PagedResult<HerbiUcotKateqoriyasiDto>
            {
                Items = pagedEntities.Items.Select(x => mapper.Map<HerbiUcotKateqoriyasiDto>(x)).ToList(),
                TotalCount = pagedEntities.TotalCount,
                PageNumber = pagedEntities.PageNumber,
                PageSize = pagedEntities.PageSize
            };
            return Result<PagedResult<HerbiUcotKateqoriyasiDto>>.Ok(dtoResult);
        }
        catch (Exception e)
        {
            return Result<PagedResult<HerbiUcotKateqoriyasiDto>>.Fail(e.Message);
        }
    }
}