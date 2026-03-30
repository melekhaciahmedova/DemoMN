using FluentValidation;

namespace DemoMN.Application.Features.Senedlerintesdiqlenmesimarsrutu_ModalForms.Commands.BulkDeleteSenedlerintesdiqlenmesimarsrutu_ModalForm;

public sealed class BulkDeleteSenedlerintesdiqlenmesimarsrutu_ModalFormValidator : AbstractValidator<BulkDeleteSenedlerintesdiqlenmesimarsrutu_ModalFormCommand>
{
    public BulkDeleteSenedlerintesdiqlenmesimarsrutu_ModalFormValidator()
    {
        RuleFor(x => x.Ids).NotNull().NotEmpty();
        RuleForEach(x => x.Ids)
            .NotNull()
            .WithMessage("Id cannot be null");
    }
}