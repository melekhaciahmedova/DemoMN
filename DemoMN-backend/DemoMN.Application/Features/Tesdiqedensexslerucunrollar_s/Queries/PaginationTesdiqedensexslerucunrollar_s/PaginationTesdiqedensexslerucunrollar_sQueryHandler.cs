using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Tesdiqedensexslerucunrollar_s.DTOs.Tesdiqedensexslerucunrollar_;
using AutoMapper;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Tesdiqedensexslerucunrollar_s.Queries.PaginationTesdiqedensexslerucunrollar_s;
public sealed class PaginationTesdiqedensexslerucunrollar_QueryHandler(ITesdiqedensexslerucunrollar_Repository repository, IMapper mapper) : IRequestHandler<PaginationTesdiqedensexslerucunrollar_Query, Result<PagedResult<Tesdiqedensexslerucunrollar_Dto>>>
{
    public async Task<Result<PagedResult<Tesdiqedensexslerucunrollar_Dto>>> Handle(PaginationTesdiqedensexslerucunrollar_Query request, CancellationToken cancellationToken)
    {
        try
        {
            var pagedEntities = await repository.GetPagedAsync(request.QueryParams, cancellationToken);
            var dtoResult = new PagedResult<Tesdiqedensexslerucunrollar_Dto>
            {
                Items = pagedEntities.Items.Select(x => mapper.Map<Tesdiqedensexslerucunrollar_Dto>(x)).ToList(),
                TotalCount = pagedEntities.TotalCount,
                PageNumber = pagedEntities.PageNumber,
                PageSize = pagedEntities.PageSize
            };
            return Result<PagedResult<Tesdiqedensexslerucunrollar_Dto>>.Ok(dtoResult);
        }
        catch (Exception e)
        {
            return Result<PagedResult<Tesdiqedensexslerucunrollar_Dto>>.Fail(e.Message);
        }
    }
}