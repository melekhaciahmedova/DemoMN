using FluentValidation;

namespace DemoMN.Application.Features.Muessise_Tabelimuessiselers.Commands.BulkUpdateMuessise_Tabelimuessiseler;

public sealed class BulkUpdateMuessise_TabelimuessiselerValidator : AbstractValidator<BulkUpdateMuessise_TabelimuessiselerCommand>
{
    public BulkUpdateMuessise_TabelimuessiselerValidator()
    {
        RuleFor(x => x.Items).NotNull().NotEmpty();
        RuleForEach(x => x.Items).NotNull();
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Id).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Tabelimuessiselerinadi).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.VOEN).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Kodu).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Ardicilliq).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Serh).NotEmpty());
    }
}