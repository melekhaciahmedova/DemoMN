using FluentValidation;

namespace DemoMN.Application.Features.Bolme_s.Commands.BulkUpdateBolme_;

public sealed class BulkUpdateBolme_Validator : AbstractValidator<BulkUpdateBolme_Command>
{
    public BulkUpdateBolme_Validator()
    {
        RuleFor(x => x.Items).NotNull().NotEmpty();
        RuleForEach(x => x.Items).NotNull();
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Id).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Kod).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Bolme).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Registerehereketedilmesin).NotNull());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Tesviriad).NotEmpty());
    }
}