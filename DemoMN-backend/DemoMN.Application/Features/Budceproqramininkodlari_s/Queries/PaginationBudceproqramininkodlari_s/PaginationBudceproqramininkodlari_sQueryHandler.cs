using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Budceproqramininkodlari_s.DTOs.Budceproqramininkodlari_;
using AutoMapper;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Budceproqramininkodlari_s.Queries.PaginationBudceproqramininkodlari_s;
public sealed class PaginationBudceproqramininkodlari_QueryHandler(IBudceproqramininkodlari_Repository repository, IMapper mapper) : IRequestHandler<PaginationBudceproqramininkodlari_Query, Result<PagedResult<Budceproqramininkodlari_Dto>>>
{
    public async Task<Result<PagedResult<Budceproqramininkodlari_Dto>>> Handle(PaginationBudceproqramininkodlari_Query request, CancellationToken cancellationToken)
    {
        try
        {
            var pagedEntities = await repository.GetPagedAsync(request.QueryParams, cancellationToken);
            var dtoResult = new PagedResult<Budceproqramininkodlari_Dto>
            {
                Items = pagedEntities.Items.Select(x => mapper.Map<Budceproqramininkodlari_Dto>(x)).ToList(),
                TotalCount = pagedEntities.TotalCount,
                PageNumber = pagedEntities.PageNumber,
                PageSize = pagedEntities.PageSize
            };
            return Result<PagedResult<Budceproqramininkodlari_Dto>>.Ok(dtoResult);
        }
        catch (Exception e)
        {
            return Result<PagedResult<Budceproqramininkodlari_Dto>>.Fail(e.Message);
        }
    }
}