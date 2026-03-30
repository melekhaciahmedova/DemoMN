using FluentValidation;

namespace DemoMN.Application.Features.Funksionaltesnifatmaddesi_s.Commands.BulkUpdateFunksionaltesnifatmaddesi_;

public sealed class BulkUpdateFunksionaltesnifatmaddesi_Validator : AbstractValidator<BulkUpdateFunksionaltesnifatmaddesi_Command>
{
    public BulkUpdateFunksionaltesnifatmaddesi_Validator()
    {
        RuleFor(x => x.Items).NotNull().NotEmpty();
        RuleForEach(x => x.Items).NotNull();
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Id).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Madde).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Budceseviyyesininkodu).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.ArdicilliqCapformaucun).NotNull());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Tesviri).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Ustbolme).NotEmpty());
    }
}