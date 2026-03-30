using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Inzibatitesnifat_s.DTOs.Inzibatitesnifat_;
using AutoMapper;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Inzibatitesnifat_s.Queries.PaginationInzibatitesnifat_s;
public sealed class PaginationInzibatitesnifat_QueryHandler(IInzibatitesnifat_Repository repository, IMapper mapper) : IRequestHandler<PaginationInzibatitesnifat_Query, Result<PagedResult<Inzibatitesnifat_Dto>>>
{
    public async Task<Result<PagedResult<Inzibatitesnifat_Dto>>> Handle(PaginationInzibatitesnifat_Query request, CancellationToken cancellationToken)
    {
        try
        {
            var pagedEntities = await repository.GetPagedAsync(request.QueryParams, cancellationToken);
            var dtoResult = new PagedResult<Inzibatitesnifat_Dto>
            {
                Items = pagedEntities.Items.Select(x => mapper.Map<Inzibatitesnifat_Dto>(x)).ToList(),
                TotalCount = pagedEntities.TotalCount,
                PageNumber = pagedEntities.PageNumber,
                PageSize = pagedEntities.PageSize
            };
            return Result<PagedResult<Inzibatitesnifat_Dto>>.Ok(dtoResult);
        }
        catch (Exception e)
        {
            return Result<PagedResult<Inzibatitesnifat_Dto>>.Fail(e.Message);
        }
    }
}