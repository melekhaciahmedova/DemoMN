using FluentValidation;

namespace DemoMN.Application.Features.Budceproqramininkodlari_s.Commands.BulkUpdateBudceproqramininkodlari_;

public sealed class BulkUpdateBudceproqramininkodlari_Validator : AbstractValidator<BulkUpdateBudceproqramininkodlari_Command>
{
    public BulkUpdateBudceproqramininkodlari_Validator()
    {
        RuleFor(x => x.Items).NotNull().NotEmpty();
        RuleForEach(x => x.Items).NotNull();
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Id).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Kod).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Adi).NotEmpty());
    }
}