using FluentValidation;

namespace DemoMN.Application.Features.Fond_s.Commands.BulkCreateFond_;

public sealed class BulkCreateFond_Validator : AbstractValidator<BulkCreateFond_Command>
{
    public BulkCreateFond_Validator()
    {
        RuleFor(x => x.Items).NotNull().NotEmpty();
        RuleForEach(x => x.Items).NotNull();
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Kod).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Adi).NotEmpty());
    }
}