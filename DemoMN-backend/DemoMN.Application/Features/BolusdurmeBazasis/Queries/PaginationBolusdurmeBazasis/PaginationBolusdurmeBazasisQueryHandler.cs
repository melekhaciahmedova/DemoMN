using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.BolusdurmeBazasis.DTOs.BolusdurmeBazasi;
using AutoMapper;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.BolusdurmeBazasis.Queries.PaginationBolusdurmeBazasis;
public sealed class PaginationBolusdurmeBazasiQueryHandler(IBolusdurmeBazasiRepository repository, IMapper mapper) : IRequestHandler<PaginationBolusdurmeBazasiQuery, Result<PagedResult<BolusdurmeBazasiDto>>>
{
    public async Task<Result<PagedResult<BolusdurmeBazasiDto>>> Handle(PaginationBolusdurmeBazasiQuery request, CancellationToken cancellationToken)
    {
        try
        {
            var pagedEntities = await repository.GetPagedAsync(request.QueryParams, cancellationToken);
            var dtoResult = new PagedResult<BolusdurmeBazasiDto>
            {
                Items = pagedEntities.Items.Select(x => mapper.Map<BolusdurmeBazasiDto>(x)).ToList(),
                TotalCount = pagedEntities.TotalCount,
                PageNumber = pagedEntities.PageNumber,
                PageSize = pagedEntities.PageSize
            };
            return Result<PagedResult<BolusdurmeBazasiDto>>.Ok(dtoResult);
        }
        catch (Exception e)
        {
            return Result<PagedResult<BolusdurmeBazasiDto>>.Fail(e.Message);
        }
    }
}