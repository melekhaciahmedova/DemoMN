using FluentValidation;

namespace DemoMN.Application.Features.Inzibatitesnifat_s.Commands.BulkCreateInzibatitesnifat_;

public sealed class BulkCreateInzibatitesnifat_Validator : AbstractValidator<BulkCreateInzibatitesnifat_Command>
{
    public BulkCreateInzibatitesnifat_Validator()
    {
        RuleFor(x => x.Items).NotNull().NotEmpty();
        RuleForEach(x => x.Items).NotNull();
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Kod).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Adi).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Tesviri).NotEmpty());
    }
}