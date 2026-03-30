using FluentValidation;

namespace DemoMN.Application.Features.Bolme_s.Commands.BulkCreateBolme_;

public sealed class BulkCreateBolme_Validator : AbstractValidator<BulkCreateBolme_Command>
{
    public BulkCreateBolme_Validator()
    {
        RuleFor(x => x.Items).NotNull().NotEmpty();
        RuleForEach(x => x.Items).NotNull();
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Kod).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Bolme).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Registerehereketedilmesin).NotNull());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Tesviriad).NotEmpty());
    }
}