using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.MuhasibatUcotundaHesablamaUsulus.DTOs.MuhasibatUcotundaHesablamaUsulu;
using AutoMapper;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.MuhasibatUcotundaHesablamaUsulus.Queries.PaginationMuhasibatUcotundaHesablamaUsulus;
public sealed class PaginationMuhasibatUcotundaHesablamaUsuluQueryHandler(IMuhasibatUcotundaHesablamaUsuluRepository repository, IMapper mapper) : IRequestHandler<PaginationMuhasibatUcotundaHesablamaUsuluQuery, Result<PagedResult<MuhasibatUcotundaHesablamaUsuluDto>>>
{
    public async Task<Result<PagedResult<MuhasibatUcotundaHesablamaUsuluDto>>> Handle(PaginationMuhasibatUcotundaHesablamaUsuluQuery request, CancellationToken cancellationToken)
    {
        try
        {
            var pagedEntities = await repository.GetPagedAsync(request.QueryParams, cancellationToken);
            var dtoResult = new PagedResult<MuhasibatUcotundaHesablamaUsuluDto>
            {
                Items = pagedEntities.Items.Select(x => mapper.Map<MuhasibatUcotundaHesablamaUsuluDto>(x)).ToList(),
                TotalCount = pagedEntities.TotalCount,
                PageNumber = pagedEntities.PageNumber,
                PageSize = pagedEntities.PageSize
            };
            return Result<PagedResult<MuhasibatUcotundaHesablamaUsuluDto>>.Ok(dtoResult);
        }
        catch (Exception e)
        {
            return Result<PagedResult<MuhasibatUcotundaHesablamaUsuluDto>>.Fail(e.Message);
        }
    }
}