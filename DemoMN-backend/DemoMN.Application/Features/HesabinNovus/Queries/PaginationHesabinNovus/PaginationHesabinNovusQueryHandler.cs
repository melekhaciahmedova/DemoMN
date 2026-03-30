using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.HesabinNovus.DTOs.HesabinNovu;
using AutoMapper;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.HesabinNovus.Queries.PaginationHesabinNovus;
public sealed class PaginationHesabinNovuQueryHandler(IHesabinNovuRepository repository, IMapper mapper) : IRequestHandler<PaginationHesabinNovuQuery, Result<PagedResult<HesabinNovuDto>>>
{
    public async Task<Result<PagedResult<HesabinNovuDto>>> Handle(PaginationHesabinNovuQuery request, CancellationToken cancellationToken)
    {
        try
        {
            var pagedEntities = await repository.GetPagedAsync(request.QueryParams, cancellationToken);
            var dtoResult = new PagedResult<HesabinNovuDto>
            {
                Items = pagedEntities.Items.Select(x => mapper.Map<HesabinNovuDto>(x)).ToList(),
                TotalCount = pagedEntities.TotalCount,
                PageNumber = pagedEntities.PageNumber,
                PageSize = pagedEntities.PageSize
            };
            return Result<PagedResult<HesabinNovuDto>>.Ok(dtoResult);
        }
        catch (Exception e)
        {
            return Result<PagedResult<HesabinNovuDto>>.Fail(e.Message);
        }
    }
}