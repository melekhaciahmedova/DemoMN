using FluentValidation;

namespace DemoMN.Application.Features.Senedlerintesdiqlenmesimarsrutu_ModalForms.Commands.DeleteSenedlerintesdiqlenmesimarsrutu_ModalForm;
public class DeleteSenedlerintesdiqlenmesimarsrutu_ModalFormValidator : AbstractValidator<DeleteSenedlerintesdiqlenmesimarsrutu_ModalFormCommand>
{
    public DeleteSenedlerintesdiqlenmesimarsrutu_ModalFormValidator()
    {
        RuleFor(x => x.Id).NotEmpty();
    }
}