using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Medaxils.DTOs.Medaxil;
using AutoMapper;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Medaxils.Queries.PaginationMedaxils;
public sealed class PaginationMedaxilQueryHandler(IMedaxilRepository repository, IMapper mapper) : IRequestHandler<PaginationMedaxilQuery, Result<PagedResult<MedaxilDto>>>
{
    public async Task<Result<PagedResult<MedaxilDto>>> Handle(PaginationMedaxilQuery request, CancellationToken cancellationToken)
    {
        try
        {
            var pagedEntities = await repository.GetPagedAsync(request.QueryParams, cancellationToken);
            var dtoResult = new PagedResult<MedaxilDto>
            {
                Items = pagedEntities.Items.Select(x => mapper.Map<MedaxilDto>(x)).ToList(),
                TotalCount = pagedEntities.TotalCount,
                PageNumber = pagedEntities.PageNumber,
                PageSize = pagedEntities.PageSize
            };
            return Result<PagedResult<MedaxilDto>>.Ok(dtoResult);
        }
        catch (Exception e)
        {
            return Result<PagedResult<MedaxilDto>>.Fail(e.Message);
        }
    }
}