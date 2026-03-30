using FluentValidation;

namespace DemoMN.Application.Features.Budceproqramininkodlari_s.Commands.BulkCreateBudceproqramininkodlari_;

public sealed class BulkCreateBudceproqramininkodlari_Validator : AbstractValidator<BulkCreateBudceproqramininkodlari_Command>
{
    public BulkCreateBudceproqramininkodlari_Validator()
    {
        RuleFor(x => x.Items).NotNull().NotEmpty();
        RuleForEach(x => x.Items).NotNull();
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Kod).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Adi).NotEmpty());
    }
}