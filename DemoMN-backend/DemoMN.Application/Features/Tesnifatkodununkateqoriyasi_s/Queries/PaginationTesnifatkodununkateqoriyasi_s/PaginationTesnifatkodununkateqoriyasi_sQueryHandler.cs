using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Tesnifatkodununkateqoriyasi_s.DTOs.Tesnifatkodununkateqoriyasi_;
using AutoMapper;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Tesnifatkodununkateqoriyasi_s.Queries.PaginationTesnifatkodununkateqoriyasi_s;
public sealed class PaginationTesnifatkodununkateqoriyasi_QueryHandler(ITesnifatkodununkateqoriyasi_Repository repository, IMapper mapper) : IRequestHandler<PaginationTesnifatkodununkateqoriyasi_Query, Result<PagedResult<Tesnifatkodununkateqoriyasi_Dto>>>
{
    public async Task<Result<PagedResult<Tesnifatkodununkateqoriyasi_Dto>>> Handle(PaginationTesnifatkodununkateqoriyasi_Query request, CancellationToken cancellationToken)
    {
        try
        {
            var pagedEntities = await repository.GetPagedAsync(request.QueryParams, cancellationToken);
            var dtoResult = new PagedResult<Tesnifatkodununkateqoriyasi_Dto>
            {
                Items = pagedEntities.Items.Select(x => mapper.Map<Tesnifatkodununkateqoriyasi_Dto>(x)).ToList(),
                TotalCount = pagedEntities.TotalCount,
                PageNumber = pagedEntities.PageNumber,
                PageSize = pagedEntities.PageSize
            };
            return Result<PagedResult<Tesnifatkodununkateqoriyasi_Dto>>.Ok(dtoResult);
        }
        catch (Exception e)
        {
            return Result<PagedResult<Tesnifatkodununkateqoriyasi_Dto>>.Fail(e.Message);
        }
    }
}