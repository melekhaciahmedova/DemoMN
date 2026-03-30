using FluentValidation;

namespace DemoMN.Application.Features.Funksionaltesnifatmaddesi_s.Commands.BulkCreateFunksionaltesnifatmaddesi_;

public sealed class BulkCreateFunksionaltesnifatmaddesi_Validator : AbstractValidator<BulkCreateFunksionaltesnifatmaddesi_Command>
{
    public BulkCreateFunksionaltesnifatmaddesi_Validator()
    {
        RuleFor(x => x.Items).NotNull().NotEmpty();
        RuleForEach(x => x.Items).NotNull();
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Madde).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Budceseviyyesininkodu).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.ArdicilliqCapformaucun).NotNull());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Tesviri).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Ustbolme).NotEmpty());
    }
}