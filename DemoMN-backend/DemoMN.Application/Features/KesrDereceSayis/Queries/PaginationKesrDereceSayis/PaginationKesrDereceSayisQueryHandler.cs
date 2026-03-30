using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.KesrDereceSayis.DTOs.KesrDereceSayi;
using AutoMapper;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.KesrDereceSayis.Queries.PaginationKesrDereceSayis;
public sealed class PaginationKesrDereceSayiQueryHandler(IKesrDereceSayiRepository repository, IMapper mapper) : IRequestHandler<PaginationKesrDereceSayiQuery, Result<PagedResult<KesrDereceSayiDto>>>
{
    public async Task<Result<PagedResult<KesrDereceSayiDto>>> Handle(PaginationKesrDereceSayiQuery request, CancellationToken cancellationToken)
    {
        try
        {
            var pagedEntities = await repository.GetPagedAsync(request.QueryParams, cancellationToken);
            var dtoResult = new PagedResult<KesrDereceSayiDto>
            {
                Items = pagedEntities.Items.Select(x => mapper.Map<KesrDereceSayiDto>(x)).ToList(),
                TotalCount = pagedEntities.TotalCount,
                PageNumber = pagedEntities.PageNumber,
                PageSize = pagedEntities.PageSize
            };
            return Result<PagedResult<KesrDereceSayiDto>>.Ok(dtoResult);
        }
        catch (Exception e)
        {
            return Result<PagedResult<KesrDereceSayiDto>>.Fail(e.Message);
        }
    }
}