using FluentValidation;

namespace DemoMN.Application.Features.Fond_s.Commands.BulkUpdateFond_;

public sealed class BulkUpdateFond_Validator : AbstractValidator<BulkUpdateFond_Command>
{
    public BulkUpdateFond_Validator()
    {
        RuleFor(x => x.Items).NotNull().NotEmpty();
        RuleForEach(x => x.Items).NotNull();
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Id).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Kod).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Adi).NotEmpty());
    }
}