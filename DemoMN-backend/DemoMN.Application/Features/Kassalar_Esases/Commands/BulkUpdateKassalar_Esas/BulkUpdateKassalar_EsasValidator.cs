using FluentValidation;

namespace DemoMN.Application.Features.Kassalar_Esases.Commands.BulkUpdateKassalar_Esas;

public sealed class BulkUpdateKassalar_EsasValidator : AbstractValidator<BulkUpdateKassalar_EsasCommand>
{
    public BulkUpdateKassalar_EsasValidator()
    {
        RuleFor(x => x.Items).NotNull().NotEmpty();
        RuleForEach(x => x.Items).NotNull();
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Id).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Adi).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Valyuta).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Identifikasiya).NotEmpty());
    }
}