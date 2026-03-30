using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Senedlerintesdiqlenmesimarsrutu_ModalForms.DTOs.Senedlerintesdiqlenmesimarsrutu_ModalForm;

namespace DemoMN.Application.Features.Senedlerintesdiqlenmesimarsrutu_ModalForms.Commands.UpdateSenedlerintesdiqlenmesimarsrutu_ModalForm;
public sealed class UpdateSenedlerintesdiqlenmesimarsrutu_ModalFormCommandHandler(ISenedlerintesdiqlenmesimarsrutu_ModalFormRepository repository, IMapper mapper) : IRequestHandler<UpdateSenedlerintesdiqlenmesimarsrutu_ModalFormCommand, Result<UpdateSenedlerintesdiqlenmesimarsrutu_ModalFormDto>>
{
    public async Task<Result<UpdateSenedlerintesdiqlenmesimarsrutu_ModalFormDto>> Handle(UpdateSenedlerintesdiqlenmesimarsrutu_ModalFormCommand request, CancellationToken cancellationToken)
    {
        try
        {
            var entity = await repository.GetByIdAsync(request.Id, true, cancellationToken);
            if (entity == null)
                return Result<UpdateSenedlerintesdiqlenmesimarsrutu_ModalFormDto>.Fail("Senedlerintesdiqlenmesimarsrutu_ModalForm not found");
            mapper.Map(request, entity);
            entity.UpdatedAt = DateTime.Now;
            await repository.SaveAsync(cancellationToken);
            var dto = mapper.Map<UpdateSenedlerintesdiqlenmesimarsrutu_ModalFormDto>(entity);
            return Result<UpdateSenedlerintesdiqlenmesimarsrutu_ModalFormDto>.Ok(dto, message: "Success");
        }
        catch (Exception e)
        {
            return Result<UpdateSenedlerintesdiqlenmesimarsrutu_ModalFormDto>.Fail(e.Message);
        }
    }
}