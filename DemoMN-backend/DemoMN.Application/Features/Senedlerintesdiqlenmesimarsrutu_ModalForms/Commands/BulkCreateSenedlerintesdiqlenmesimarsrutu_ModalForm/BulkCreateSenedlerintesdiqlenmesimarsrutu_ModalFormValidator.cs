using FluentValidation;

namespace DemoMN.Application.Features.Senedlerintesdiqlenmesimarsrutu_ModalForms.Commands.BulkCreateSenedlerintesdiqlenmesimarsrutu_ModalForm;

public sealed class BulkCreateSenedlerintesdiqlenmesimarsrutu_ModalFormValidator : AbstractValidator<BulkCreateSenedlerintesdiqlenmesimarsrutu_ModalFormCommand>
{
    public BulkCreateSenedlerintesdiqlenmesimarsrutu_ModalFormValidator()
    {
        RuleFor(x => x.Items).NotNull().NotEmpty();
        RuleForEach(x => x.Items).NotNull();
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Kod).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Adi).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Ustbolme).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Senedinnovu).NotEmpty());
    }
}