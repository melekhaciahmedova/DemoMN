using FluentValidation;

namespace DemoMN.Application.Features.Teserrufatemeliyyatlari_Esases.Commands.BulkCreateTeserrufatemeliyyatlari_Esas;

public sealed class BulkCreateTeserrufatemeliyyatlari_EsasValidator : AbstractValidator<BulkCreateTeserrufatemeliyyatlari_EsasCommand>
{
    public BulkCreateTeserrufatemeliyyatlari_EsasValidator()
    {
        RuleFor(x => x.Items).NotNull().NotEmpty();
        RuleForEach(x => x.Items).NotNull();
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Adi).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Tamadi).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Teserrufatemeliyyatlari).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Istifadeet_Budcelesmede).NotNull());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Istifadeet_Beynelxalqucotda).NotNull());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Istifadeet_Secimucun).NotNull());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Istifadeet_Senedlerreyestrinde).NotNull());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Istifadeet_Girismehdudiyyetleriucun).NotNull());
    }
}