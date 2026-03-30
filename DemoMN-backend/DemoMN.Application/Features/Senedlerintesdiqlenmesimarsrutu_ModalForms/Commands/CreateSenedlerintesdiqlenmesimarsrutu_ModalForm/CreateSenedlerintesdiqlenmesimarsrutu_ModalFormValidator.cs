using FluentValidation;

namespace DemoMN.Application.Features.Senedlerintesdiqlenmesimarsrutu_ModalForms.Commands.CreateSenedlerintesdiqlenmesimarsrutu_ModalForm
{
    public sealed class CreateSenedlerintesdiqlenmesimarsrutu_ModalFormValidator : AbstractValidator<CreateSenedlerintesdiqlenmesimarsrutu_ModalFormCommand>
    {
        public CreateSenedlerintesdiqlenmesimarsrutu_ModalFormValidator()
        {
            RuleFor(x => x.Kod).NotEmpty();
            RuleFor(x => x.Adi).NotEmpty();
            RuleFor(x => x.Ustbolme).NotEmpty();
            RuleFor(x => x.Senedinnovu).NotEmpty();
            RuleFor(x => x.Muessise_TabelimuessiselerId).NotEmpty();
        }
    }
}