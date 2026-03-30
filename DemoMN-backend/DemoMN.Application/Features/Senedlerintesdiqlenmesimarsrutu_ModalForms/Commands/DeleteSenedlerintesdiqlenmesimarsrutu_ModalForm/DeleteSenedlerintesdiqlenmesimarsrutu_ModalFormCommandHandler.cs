using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Senedlerintesdiqlenmesimarsrutu_ModalForms.DTOs.Senedlerintesdiqlenmesimarsrutu_ModalForm;

namespace DemoMN.Application.Features.Senedlerintesdiqlenmesimarsrutu_ModalForms.Commands.DeleteSenedlerintesdiqlenmesimarsrutu_ModalForm;
public sealed class DeleteSenedlerintesdiqlenmesimarsrutu_ModalFormCommandHandler(ISenedlerintesdiqlenmesimarsrutu_ModalFormRepository repository) : IRequestHandler<DeleteSenedlerintesdiqlenmesimarsrutu_ModalFormCommand, Result<DeleteSenedlerintesdiqlenmesimarsrutu_ModalFormDto>>
{
    public async Task<Result<DeleteSenedlerintesdiqlenmesimarsrutu_ModalFormDto>> Handle(DeleteSenedlerintesdiqlenmesimarsrutu_ModalFormCommand request, CancellationToken cancellationToken)
    {
        try
        {
            var deleted = await repository.DeleteAsync(request.Id, cancellationToken);
            if (!deleted)
                return Result<DeleteSenedlerintesdiqlenmesimarsrutu_ModalFormDto>.Fail("Senedlerintesdiqlenmesimarsrutu_ModalForm not found");
            return Result<DeleteSenedlerintesdiqlenmesimarsrutu_ModalFormDto>.Ok(new DeleteSenedlerintesdiqlenmesimarsrutu_ModalFormDto { Id = request.Id }, "Success");
        }
        catch (Exception e)
        {
            return Result<DeleteSenedlerintesdiqlenmesimarsrutu_ModalFormDto>.Fail(e.Message);
        }
    }
}