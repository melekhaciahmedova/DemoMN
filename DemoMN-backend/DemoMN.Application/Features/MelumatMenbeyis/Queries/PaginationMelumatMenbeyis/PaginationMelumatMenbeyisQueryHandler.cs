using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.MelumatMenbeyis.DTOs.MelumatMenbeyi;
using AutoMapper;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.MelumatMenbeyis.Queries.PaginationMelumatMenbeyis;
public sealed class PaginationMelumatMenbeyiQueryHandler(IMelumatMenbeyiRepository repository, IMapper mapper) : IRequestHandler<PaginationMelumatMenbeyiQuery, Result<PagedResult<MelumatMenbeyiDto>>>
{
    public async Task<Result<PagedResult<MelumatMenbeyiDto>>> Handle(PaginationMelumatMenbeyiQuery request, CancellationToken cancellationToken)
    {
        try
        {
            var pagedEntities = await repository.GetPagedAsync(request.QueryParams, cancellationToken);
            var dtoResult = new PagedResult<MelumatMenbeyiDto>
            {
                Items = pagedEntities.Items.Select(x => mapper.Map<MelumatMenbeyiDto>(x)).ToList(),
                TotalCount = pagedEntities.TotalCount,
                PageNumber = pagedEntities.PageNumber,
                PageSize = pagedEntities.PageSize
            };
            return Result<PagedResult<MelumatMenbeyiDto>>.Ok(dtoResult);
        }
        catch (Exception e)
        {
            return Result<PagedResult<MelumatMenbeyiDto>>.Fail(e.Message);
        }
    }
}