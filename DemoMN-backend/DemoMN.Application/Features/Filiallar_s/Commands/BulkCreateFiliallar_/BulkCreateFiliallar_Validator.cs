using FluentValidation;

namespace DemoMN.Application.Features.Filiallar_s.Commands.BulkCreateFiliallar_;

public sealed class BulkCreateFiliallar_Validator : AbstractValidator<BulkCreateFiliallar_Command>
{
    public BulkCreateFiliallar_Validator()
    {
        RuleFor(x => x.Items).NotNull().NotEmpty();
        RuleForEach(x => x.Items).NotNull();
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Kod).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Ad).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Qisaadi).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Ardicilliq).NotNull());
    }
}