using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.MesuliyyetRolus.DTOs.MesuliyyetRolu;
using AutoMapper;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.MesuliyyetRolus.Queries.PaginationMesuliyyetRolus;
public sealed class PaginationMesuliyyetRoluQueryHandler(IMesuliyyetRoluRepository repository, IMapper mapper) : IRequestHandler<PaginationMesuliyyetRoluQuery, Result<PagedResult<MesuliyyetRoluDto>>>
{
    public async Task<Result<PagedResult<MesuliyyetRoluDto>>> Handle(PaginationMesuliyyetRoluQuery request, CancellationToken cancellationToken)
    {
        try
        {
            var pagedEntities = await repository.GetPagedAsync(request.QueryParams, cancellationToken);
            var dtoResult = new PagedResult<MesuliyyetRoluDto>
            {
                Items = pagedEntities.Items.Select(x => mapper.Map<MesuliyyetRoluDto>(x)).ToList(),
                TotalCount = pagedEntities.TotalCount,
                PageNumber = pagedEntities.PageNumber,
                PageSize = pagedEntities.PageSize
            };
            return Result<PagedResult<MesuliyyetRoluDto>>.Ok(dtoResult);
        }
        catch (Exception e)
        {
            return Result<PagedResult<MesuliyyetRoluDto>>.Fail(e.Message);
        }
    }
}