using FluentValidation;

namespace DemoMN.Application.Features.Tesdiqedensexslerucunrollar_s.Commands.BulkCreateTesdiqedensexslerucunrollar_;

public sealed class BulkCreateTesdiqedensexslerucunrollar_Validator : AbstractValidator<BulkCreateTesdiqedensexslerucunrollar_Command>
{
    public BulkCreateTesdiqedensexslerucunrollar_Validator()
    {
        RuleFor(x => x.Items).NotNull().NotEmpty();
        RuleForEach(x => x.Items).NotNull();
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Kod).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Capucun).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Yonlendirmeyeicazeverilir).NotNull());
    }
}