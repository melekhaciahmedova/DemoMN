using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Funksionaltesnifatmaddesi_s.DTOs.Funksionaltesnifatmaddesi_;
using AutoMapper;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Funksionaltesnifatmaddesi_s.Queries.PaginationFunksionaltesnifatmaddesi_s;
public sealed class PaginationFunksionaltesnifatmaddesi_QueryHandler(IFunksionaltesnifatmaddesi_Repository repository, IMapper mapper) : IRequestHandler<PaginationFunksionaltesnifatmaddesi_Query, Result<PagedResult<Funksionaltesnifatmaddesi_Dto>>>
{
    public async Task<Result<PagedResult<Funksionaltesnifatmaddesi_Dto>>> Handle(PaginationFunksionaltesnifatmaddesi_Query request, CancellationToken cancellationToken)
    {
        try
        {
            var pagedEntities = await repository.GetPagedAsync(request.QueryParams, cancellationToken);
            var dtoResult = new PagedResult<Funksionaltesnifatmaddesi_Dto>
            {
                Items = pagedEntities.Items.Select(x => mapper.Map<Funksionaltesnifatmaddesi_Dto>(x)).ToList(),
                TotalCount = pagedEntities.TotalCount,
                PageNumber = pagedEntities.PageNumber,
                PageSize = pagedEntities.PageSize
            };
            return Result<PagedResult<Funksionaltesnifatmaddesi_Dto>>.Ok(dtoResult);
        }
        catch (Exception e)
        {
            return Result<PagedResult<Funksionaltesnifatmaddesi_Dto>>.Fail(e.Message);
        }
    }
}