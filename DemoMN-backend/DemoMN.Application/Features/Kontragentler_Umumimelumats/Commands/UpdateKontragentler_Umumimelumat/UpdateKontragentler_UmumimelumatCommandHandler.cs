using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Kontragentler_Umumimelumats.DTOs.Kontragentler_Umumimelumat;

namespace DemoMN.Application.Features.Kontragentler_Umumimelumats.Commands.UpdateKontragentler_Umumimelumat;
public sealed class UpdateKontragentler_UmumimelumatCommandHandler(IKontragentler_UmumimelumatRepository repository, IMapper mapper) : IRequestHandler<UpdateKontragentler_UmumimelumatCommand, Result<UpdateKontragentler_UmumimelumatDto>>
{
    public async Task<Result<UpdateKontragentler_UmumimelumatDto>> Handle(UpdateKontragentler_UmumimelumatCommand request, CancellationToken cancellationToken)
    {
        try
        {
            var entity = await repository.GetByIdAsync(request.Id, true, cancellationToken);
            if (entity == null)
                return Result<UpdateKontragentler_UmumimelumatDto>.Fail("Kontragentler_Umumimelumat not found");
            mapper.Map(request, entity);
            entity.UpdatedAt = DateTime.Now;
            await repository.SaveAsync(cancellationToken);
            var dto = mapper.Map<UpdateKontragentler_UmumimelumatDto>(entity);
            return Result<UpdateKontragentler_UmumimelumatDto>.Ok(dto, message: "Success");
        }
        catch (Exception e)
        {
            return Result<UpdateKontragentler_UmumimelumatDto>.Fail(e.Message);
        }
    }
}