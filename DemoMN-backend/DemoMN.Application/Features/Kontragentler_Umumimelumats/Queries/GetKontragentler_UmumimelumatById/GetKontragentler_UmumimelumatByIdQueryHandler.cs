using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Kontragentler_Umumimelumats.DTOs.Kontragentler_Umumimelumat;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Kontragentler_Umumimelumats.Queries.GetKontragentler_UmumimelumatById;
public sealed class GetKontragentler_UmumimelumatsQueryHandler(IKontragentler_UmumimelumatRepository repository, IMapper mapper) : IRequestHandler<GetKontragentler_UmumimelumatByIdQuery, Result<Kontragentler_UmumimelumatDto>>
{
    public async Task<Result<Kontragentler_UmumimelumatDto>> Handle(GetKontragentler_UmumimelumatByIdQuery request, CancellationToken cancellationToken)
    {
        try
        {
            var item = await repository.GetByIdAsync(request.Id, ct: cancellationToken);
            if (item == null)
                return Result<Kontragentler_UmumimelumatDto>.Fail("Not found");
            return Result<Kontragentler_UmumimelumatDto>.Ok(mapper.Map<Kontragentler_UmumimelumatDto>(item));
        }
        catch (Exception e)
        {
            return Result<Kontragentler_UmumimelumatDto>.Fail(e.Message);
        }
    }
}