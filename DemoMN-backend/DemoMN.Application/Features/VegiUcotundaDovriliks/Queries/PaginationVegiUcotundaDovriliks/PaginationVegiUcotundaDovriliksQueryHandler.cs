using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.VegiUcotundaDovriliks.DTOs.VegiUcotundaDovrilik;
using AutoMapper;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.VegiUcotundaDovriliks.Queries.PaginationVegiUcotundaDovriliks;
public sealed class PaginationVegiUcotundaDovrilikQueryHandler(IVegiUcotundaDovrilikRepository repository, IMapper mapper) : IRequestHandler<PaginationVegiUcotundaDovrilikQuery, Result<PagedResult<VegiUcotundaDovrilikDto>>>
{
    public async Task<Result<PagedResult<VegiUcotundaDovrilikDto>>> Handle(PaginationVegiUcotundaDovrilikQuery request, CancellationToken cancellationToken)
    {
        try
        {
            var pagedEntities = await repository.GetPagedAsync(request.QueryParams, cancellationToken);
            var dtoResult = new PagedResult<VegiUcotundaDovrilikDto>
            {
                Items = pagedEntities.Items.Select(x => mapper.Map<VegiUcotundaDovrilikDto>(x)).ToList(),
                TotalCount = pagedEntities.TotalCount,
                PageNumber = pagedEntities.PageNumber,
                PageSize = pagedEntities.PageSize
            };
            return Result<PagedResult<VegiUcotundaDovrilikDto>>.Ok(dtoResult);
        }
        catch (Exception e)
        {
            return Result<PagedResult<VegiUcotundaDovrilikDto>>.Fail(e.Message);
        }
    }
}