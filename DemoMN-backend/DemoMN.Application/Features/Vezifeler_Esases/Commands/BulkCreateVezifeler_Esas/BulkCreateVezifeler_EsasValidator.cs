using FluentValidation;

namespace DemoMN.Application.Features.Vezifeler_Esases.Commands.BulkCreateVezifeler_Esas;

public sealed class BulkCreateVezifeler_EsasValidator : AbstractValidator<BulkCreateVezifeler_EsasCommand>
{
    public BulkCreateVezifeler_EsasValidator()
    {
        RuleFor(x => x.Items).NotNull().NotEmpty();
        RuleForEach(x => x.Items).NotNull();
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