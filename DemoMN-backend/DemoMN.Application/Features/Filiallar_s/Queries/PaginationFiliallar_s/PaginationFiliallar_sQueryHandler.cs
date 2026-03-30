using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Filiallar_s.DTOs.Filiallar_;
using AutoMapper;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Filiallar_s.Queries.PaginationFiliallar_s;
public sealed class PaginationFiliallar_QueryHandler(IFiliallar_Repository repository, IMapper mapper) : IRequestHandler<PaginationFiliallar_Query, Result<PagedResult<Filiallar_Dto>>>
{
    public async Task<Result<PagedResult<Filiallar_Dto>>> Handle(PaginationFiliallar_Query request, CancellationToken cancellationToken)
    {
        try
        {
            var pagedEntities = await repository.GetPagedAsync(request.QueryParams, cancellationToken);
            var dtoResult = new PagedResult<Filiallar_Dto>
            {
                Items = pagedEntities.Items.Select(x => mapper.Map<Filiallar_Dto>(x)).ToList(),
                TotalCount = pagedEntities.TotalCount,
                PageNumber = pagedEntities.PageNumber,
                PageSize = pagedEntities.PageSize
            };
            return Result<PagedResult<Filiallar_Dto>>.Ok(dtoResult);
        }
        catch (Exception e)
        {
            return Result<PagedResult<Filiallar_Dto>>.Fail(e.Message);
        }
    }
}