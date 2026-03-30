using FluentValidation;

namespace DemoMN.Application.Features.Muessise_Tabelimuessiselers.Commands.BulkCreateMuessise_Tabelimuessiseler;

public sealed class BulkCreateMuessise_TabelimuessiselerValidator : AbstractValidator<BulkCreateMuessise_TabelimuessiselerCommand>
{
    public BulkCreateMuessise_TabelimuessiselerValidator()
    {
        RuleFor(x => x.Items).NotNull().NotEmpty();
        RuleForEach(x => x.Items).NotNull();
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Tabelimuessiselerinadi).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.VOEN).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Kodu).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Ardicilliq).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Serh).NotEmpty());
    }
}