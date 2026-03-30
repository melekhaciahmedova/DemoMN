using FluentValidation;

namespace DemoMN.Application.Features.Senedlerintesdiqlenmesimarsrutu_ModalForms.Commands.UpdateSenedlerintesdiqlenmesimarsrutu_ModalForm;
public sealed class UpdateSenedlerintesdiqlenmesimarsrutu_ModalFormValidator : AbstractValidator<UpdateSenedlerintesdiqlenmesimarsrutu_ModalFormCommand>
{
    public UpdateSenedlerintesdiqlenmesimarsrutu_ModalFormValidator()
    {
        RuleFor(x => x.Id).NotEmpty();
        RuleFor(x => x.Kod).NotEmpty();
        RuleFor(x => x.Adi).NotEmpty();
        RuleFor(x => x.Ustbolme).NotEmpty();
        RuleFor(x => x.Senedinnovu).NotEmpty();
        RuleFor(x => x.Muessise_TabelimuessiselerId).NotEmpty();
    }
}