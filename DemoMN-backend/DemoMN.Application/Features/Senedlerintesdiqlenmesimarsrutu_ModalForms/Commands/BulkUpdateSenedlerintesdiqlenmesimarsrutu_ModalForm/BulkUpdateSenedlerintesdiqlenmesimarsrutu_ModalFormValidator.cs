using FluentValidation;

namespace DemoMN.Application.Features.Senedlerintesdiqlenmesimarsrutu_ModalForms.Commands.BulkUpdateSenedlerintesdiqlenmesimarsrutu_ModalForm;

public sealed class BulkUpdateSenedlerintesdiqlenmesimarsrutu_ModalFormValidator : AbstractValidator<BulkUpdateSenedlerintesdiqlenmesimarsrutu_ModalFormCommand>
{
    public BulkUpdateSenedlerintesdiqlenmesimarsrutu_ModalFormValidator()
    {
        RuleFor(x => x.Items).NotNull().NotEmpty();
        RuleForEach(x => x.Items).NotNull();
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Id).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Kod).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Adi).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Ustbolme).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Senedinnovu).NotEmpty());
    }
}