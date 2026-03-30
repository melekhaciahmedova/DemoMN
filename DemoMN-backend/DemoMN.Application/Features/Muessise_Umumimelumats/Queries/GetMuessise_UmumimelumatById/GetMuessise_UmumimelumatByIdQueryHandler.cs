using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Muessise_Umumimelumats.DTOs.Muessise_Umumimelumat;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Muessise_Umumimelumats.Queries.GetMuessise_UmumimelumatById;
public sealed class GetMuessise_UmumimelumatsQueryHandler(IMuessise_UmumimelumatRepository repository, IMapper mapper) : IRequestHandler<GetMuessise_UmumimelumatByIdQuery, Result<Muessise_UmumimelumatDto>>
{
    public async Task<Result<Muessise_UmumimelumatDto>> Handle(GetMuessise_UmumimelumatByIdQuery request, CancellationToken cancellationToken)
    {
        try
        {
            var item = await repository.GetByIdAsync(request.Id, ct: cancellationToken);
            if (item == null)
                return Result<Muessise_UmumimelumatDto>.Fail("Not found");
            return Result<Muessise_UmumimelumatDto>.Ok(mapper.Map<Muessise_UmumimelumatDto>(item));
        }
        catch (Exception e)
        {
            return Result<Muessise_UmumimelumatDto>.Fail(e.Message);
        }
    }
}