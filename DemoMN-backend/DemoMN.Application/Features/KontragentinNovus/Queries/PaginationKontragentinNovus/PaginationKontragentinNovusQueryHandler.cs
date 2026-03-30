using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.KontragentinNovus.DTOs.KontragentinNovu;
using AutoMapper;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.KontragentinNovus.Queries.PaginationKontragentinNovus;
public sealed class PaginationKontragentinNovuQueryHandler(IKontragentinNovuRepository repository, IMapper mapper) : IRequestHandler<PaginationKontragentinNovuQuery, Result<PagedResult<KontragentinNovuDto>>>
{
    public async Task<Result<PagedResult<KontragentinNovuDto>>> Handle(PaginationKontragentinNovuQuery request, CancellationToken cancellationToken)
    {
        try
        {
            var pagedEntities = await repository.GetPagedAsync(request.QueryParams, cancellationToken);
            var dtoResult = new PagedResult<KontragentinNovuDto>
            {
                Items = pagedEntities.Items.Select(x => mapper.Map<KontragentinNovuDto>(x)).ToList(),
                TotalCount = pagedEntities.TotalCount,
                PageNumber = pagedEntities.PageNumber,
                PageSize = pagedEntities.PageSize
            };
            return Result<PagedResult<KontragentinNovuDto>>.Ok(dtoResult);
        }
        catch (Exception e)
        {
            return Result<PagedResult<KontragentinNovuDto>>.Fail(e.Message);
        }
    }
}