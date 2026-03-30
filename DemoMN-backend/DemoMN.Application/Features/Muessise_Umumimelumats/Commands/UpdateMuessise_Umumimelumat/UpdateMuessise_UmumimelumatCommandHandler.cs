using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Muessise_Umumimelumats.DTOs.Muessise_Umumimelumat;

namespace DemoMN.Application.Features.Muessise_Umumimelumats.Commands.UpdateMuessise_Umumimelumat;
public sealed class UpdateMuessise_UmumimelumatCommandHandler(IMuessise_UmumimelumatRepository repository, IMapper mapper) : IRequestHandler<UpdateMuessise_UmumimelumatCommand, Result<UpdateMuessise_UmumimelumatDto>>
{
    public async Task<Result<UpdateMuessise_UmumimelumatDto>> Handle(UpdateMuessise_UmumimelumatCommand request, CancellationToken cancellationToken)
    {
        try
        {
            var entity = await repository.GetByIdAsync(request.Id, true, cancellationToken);
            if (entity == null)
                return Result<UpdateMuessise_UmumimelumatDto>.Fail("Muessise_Umumimelumat not found");
            mapper.Map(request, entity);
            entity.UpdatedAt = DateTime.Now;
            await repository.SaveAsync(cancellationToken);
            var dto = mapper.Map<UpdateMuessise_UmumimelumatDto>(entity);
            return Result<UpdateMuessise_UmumimelumatDto>.Ok(dto, message: "Success");
        }
        catch (Exception e)
        {
            return Result<UpdateMuessise_UmumimelumatDto>.Fail(e.Message);
        }
    }
}