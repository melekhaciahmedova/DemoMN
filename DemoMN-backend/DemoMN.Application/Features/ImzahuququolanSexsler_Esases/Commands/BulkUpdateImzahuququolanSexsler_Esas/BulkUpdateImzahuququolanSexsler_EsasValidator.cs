using FluentValidation;

namespace DemoMN.Application.Features.ImzahuququolanSexsler_Esases.Commands.BulkUpdateImzahuququolanSexsler_Esas;

public sealed class BulkUpdateImzahuququolanSexsler_EsasValidator : AbstractValidator<BulkUpdateImzahuququolanSexsler_EsasCommand>
{
    public BulkUpdateImzahuququolanSexsler_EsasValidator()
    {
        RuleFor(x => x.Items).NotNull().NotEmpty();
        RuleForEach(x => x.Items).NotNull();
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Id).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Nomre).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Kod).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Mesulsexs).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.MuessiseShexs).NotNull());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Capucunvezifetesviri).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Isadi).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Statcedveliuzrevezife).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Etibarliliqdovru_Baslama).NotNull());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Etibarliliqdovru_Bitme).NotNull());
    }
}