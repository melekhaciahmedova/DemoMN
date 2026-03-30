using FluentValidation;

namespace DemoMN.Application.Features.Kassalar_Esases.Commands.BulkCreateKassalar_Esas;

public sealed class BulkCreateKassalar_EsasValidator : AbstractValidator<BulkCreateKassalar_EsasCommand>
{
    public BulkCreateKassalar_EsasValidator()
    {
        RuleFor(x => x.Items).NotNull().NotEmpty();
        RuleForEach(x => x.Items).NotNull();
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Adi).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Valyuta).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Identifikasiya).NotEmpty());
    }
}