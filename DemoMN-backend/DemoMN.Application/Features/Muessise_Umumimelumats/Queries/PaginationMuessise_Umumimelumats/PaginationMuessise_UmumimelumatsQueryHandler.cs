using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Muessise_Umumimelumats.DTOs.Muessise_Umumimelumat;
using AutoMapper;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Muessise_Umumimelumats.Queries.PaginationMuessise_Umumimelumats;
public sealed class PaginationMuessise_UmumimelumatQueryHandler(IMuessise_UmumimelumatRepository repository, IMapper mapper) : IRequestHandler<PaginationMuessise_UmumimelumatQuery, Result<PagedResult<Muessise_UmumimelumatDto>>>
{
    public async Task<Result<PagedResult<Muessise_UmumimelumatDto>>> Handle(PaginationMuessise_UmumimelumatQuery request, CancellationToken cancellationToken)
    {
        try
        {
            var pagedEntities = await repository.GetPagedAsync(request.QueryParams, cancellationToken);
            var dtoResult = new PagedResult<Muessise_UmumimelumatDto>
            {
                Items = pagedEntities.Items.Select(x => mapper.Map<Muessise_UmumimelumatDto>(x)).ToList(),
                TotalCount = pagedEntities.TotalCount,
                PageNumber = pagedEntities.PageNumber,
                PageSize = pagedEntities.PageSize
            };
            return Result<PagedResult<Muessise_UmumimelumatDto>>.Ok(dtoResult);
        }
        catch (Exception e)
        {
            return Result<PagedResult<Muessise_UmumimelumatDto>>.Fail(e.Message);
        }
    }
}