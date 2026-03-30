using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Fond_s.DTOs.Fond_;
using AutoMapper;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Fond_s.Queries.PaginationFond_s;
public sealed class PaginationFond_QueryHandler(IFond_Repository repository, IMapper mapper) : IRequestHandler<PaginationFond_Query, Result<PagedResult<Fond_Dto>>>
{
    public async Task<Result<PagedResult<Fond_Dto>>> Handle(PaginationFond_Query request, CancellationToken cancellationToken)
    {
        try
        {
            var pagedEntities = await repository.GetPagedAsync(request.QueryParams, cancellationToken);
            var dtoResult = new PagedResult<Fond_Dto>
            {
                Items = pagedEntities.Items.Select(x => mapper.Map<Fond_Dto>(x)).ToList(),
                TotalCount = pagedEntities.TotalCount,
                PageNumber = pagedEntities.PageNumber,
                PageSize = pagedEntities.PageSize
            };
            return Result<PagedResult<Fond_Dto>>.Ok(dtoResult);
        }
        catch (Exception e)
        {
            return Result<PagedResult<Fond_Dto>>.Fail(e.Message);
        }
    }
}