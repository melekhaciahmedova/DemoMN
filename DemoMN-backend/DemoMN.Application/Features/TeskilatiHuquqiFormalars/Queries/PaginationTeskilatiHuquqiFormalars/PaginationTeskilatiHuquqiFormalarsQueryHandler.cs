using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.TeskilatiHuquqiFormalars.DTOs.TeskilatiHuquqiFormalar;
using AutoMapper;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.TeskilatiHuquqiFormalars.Queries.PaginationTeskilatiHuquqiFormalars;
public sealed class PaginationTeskilatiHuquqiFormalarQueryHandler(ITeskilatiHuquqiFormalarRepository repository, IMapper mapper) : IRequestHandler<PaginationTeskilatiHuquqiFormalarQuery, Result<PagedResult<TeskilatiHuquqiFormalarDto>>>
{
    public async Task<Result<PagedResult<TeskilatiHuquqiFormalarDto>>> Handle(PaginationTeskilatiHuquqiFormalarQuery request, CancellationToken cancellationToken)
    {
        try
        {
            var pagedEntities = await repository.GetPagedAsync(request.QueryParams, cancellationToken);
            var dtoResult = new PagedResult<TeskilatiHuquqiFormalarDto>
            {
                Items = pagedEntities.Items.Select(x => mapper.Map<TeskilatiHuquqiFormalarDto>(x)).ToList(),
                TotalCount = pagedEntities.TotalCount,
                PageNumber = pagedEntities.PageNumber,
                PageSize = pagedEntities.PageSize
            };
            return Result<PagedResult<TeskilatiHuquqiFormalarDto>>.Ok(dtoResult);
        }
        catch (Exception e)
        {
            return Result<PagedResult<TeskilatiHuquqiFormalarDto>>.Fail(e.Message);
        }
    }
}