using FluentValidation;

namespace DemoMN.Application.Features.Tesdiqedensexslerucunrollar_s.Commands.BulkUpdateTesdiqedensexslerucunrollar_;

public sealed class BulkUpdateTesdiqedensexslerucunrollar_Validator : AbstractValidator<BulkUpdateTesdiqedensexslerucunrollar_Command>
{
    public BulkUpdateTesdiqedensexslerucunrollar_Validator()
    {
        RuleFor(x => x.Items).NotNull().NotEmpty();
        RuleForEach(x => x.Items).NotNull();
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Id).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Kod).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Capucun).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Yonlendirmeyeicazeverilir).NotNull());
    }
}