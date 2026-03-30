using FluentValidation;

namespace DemoMN.Application.Features.Valyutamezenneleris.Commands.BulkUpdateValyutamezenneleri;

public sealed class BulkUpdateValyutamezenneleriValidator : AbstractValidator<BulkUpdateValyutamezenneleriCommand>
{
    public BulkUpdateValyutamezenneleriValidator()
    {
        RuleFor(x => x.Items).NotNull().NotEmpty();
        RuleForEach(x => x.Items).NotNull();
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Id).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Mezennenintarixi).NotNull());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Valyuta).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Mezenne).NotNull());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Tambolunme).NotEmpty());
    }
}