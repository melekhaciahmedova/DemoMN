using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Kontragentler_Umumimelumats.DTOs.Kontragentler_Umumimelumat;
using AutoMapper;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Kontragentler_Umumimelumats.Queries.PaginationKontragentler_Umumimelumats;
public sealed class PaginationKontragentler_UmumimelumatQueryHandler(IKontragentler_UmumimelumatRepository repository, IMapper mapper) : IRequestHandler<PaginationKontragentler_UmumimelumatQuery, Result<PagedResult<Kontragentler_UmumimelumatDto>>>
{
    public async Task<Result<PagedResult<Kontragentler_UmumimelumatDto>>> Handle(PaginationKontragentler_UmumimelumatQuery request, CancellationToken cancellationToken)
    {
        try
        {
            var pagedEntities = await repository.GetPagedAsync(request.QueryParams, cancellationToken);
            var dtoResult = new PagedResult<Kontragentler_UmumimelumatDto>
            {
                Items = pagedEntities.Items.Select(x => mapper.Map<Kontragentler_UmumimelumatDto>(x)).ToList(),
                TotalCount = pagedEntities.TotalCount,
                PageNumber = pagedEntities.PageNumber,
                PageSize = pagedEntities.PageSize
            };
            return Result<PagedResult<Kontragentler_UmumimelumatDto>>.Ok(dtoResult);
        }
        catch (Exception e)
        {
            return Result<PagedResult<Kontragentler_UmumimelumatDto>>.Fail(e.Message);
        }
    }
}