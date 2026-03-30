using FluentValidation;

namespace DemoMN.Application.Features.Inzibatitesnifat_s.Commands.BulkUpdateInzibatitesnifat_;

public sealed class BulkUpdateInzibatitesnifat_Validator : AbstractValidator<BulkUpdateInzibatitesnifat_Command>
{
    public BulkUpdateInzibatitesnifat_Validator()
    {
        RuleFor(x => x.Items).NotNull().NotEmpty();
        RuleForEach(x => x.Items).NotNull();
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Id).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Kod).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Adi).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Tesviri).NotEmpty());
    }
}