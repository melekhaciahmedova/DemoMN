using FluentValidation;

namespace DemoMN.Application.Features.Vezifeler_Esases.Commands.BulkUpdateVezifeler_Esas;

public sealed class BulkUpdateVezifeler_EsasValidator : AbstractValidator<BulkUpdateVezifeler_EsasCommand>
{
    public BulkUpdateVezifeler_EsasValidator()
    {
        RuleFor(x => x.Items).NotNull().NotEmpty();
        RuleForEach(x => x.Items).NotNull();
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Id).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Adi).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Qisaadi).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Ardicilliq).NotNull());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Vezifestatcedvelinedaxiledilib).NotNull());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Vezifestatcedvelindencixarilibvebutarixdenistifadeedilmir).NotNull());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Tarix).NotNull());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Tarix_).NotNull());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Zereregoreelavehaqq_Zereregoreelavehaqqodenilir).NotNull());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Zereregoreelavehaqq_Emsal).NotNull());
    }
}