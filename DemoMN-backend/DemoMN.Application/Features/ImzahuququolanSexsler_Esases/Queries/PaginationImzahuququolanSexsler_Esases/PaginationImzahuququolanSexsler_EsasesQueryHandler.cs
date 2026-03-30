using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.ImzahuququolanSexsler_Esases.DTOs.ImzahuququolanSexsler_Esas;
using AutoMapper;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.ImzahuququolanSexsler_Esases.Queries.PaginationImzahuququolanSexsler_Esases;
public sealed class PaginationImzahuququolanSexsler_EsasQueryHandler(IImzahuququolanSexsler_EsasRepository repository, IMapper mapper) : IRequestHandler<PaginationImzahuququolanSexsler_EsasQuery, Result<PagedResult<ImzahuququolanSexsler_EsasDto>>>
{
    public async Task<Result<PagedResult<ImzahuququolanSexsler_EsasDto>>> Handle(PaginationImzahuququolanSexsler_EsasQuery request, CancellationToken cancellationToken)
    {
        try
        {
            var pagedEntities = await repository.GetPagedAsync(request.QueryParams, cancellationToken);
            var dtoResult = new PagedResult<ImzahuququolanSexsler_EsasDto>
            {
                Items = pagedEntities.Items.Select(x => mapper.Map<ImzahuququolanSexsler_EsasDto>(x)).ToList(),
                TotalCount = pagedEntities.TotalCount,
                PageNumber = pagedEntities.PageNumber,
                PageSize = pagedEntities.PageSize
            };
            return Result<PagedResult<ImzahuququolanSexsler_EsasDto>>.Ok(dtoResult);
        }
        catch (Exception e)
        {
            return Result<PagedResult<ImzahuququolanSexsler_EsasDto>>.Fail(e.Message);
        }
    }
}