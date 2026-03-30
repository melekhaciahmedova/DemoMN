using FluentValidation;

namespace DemoMN.Application.Features.Teserrufatemeliyyatlari_Esases.Commands.BulkUpdateTeserrufatemeliyyatlari_Esas;

public sealed class BulkUpdateTeserrufatemeliyyatlari_EsasValidator : AbstractValidator<BulkUpdateTeserrufatemeliyyatlari_EsasCommand>
{
    public BulkUpdateTeserrufatemeliyyatlari_EsasValidator()
    {
        RuleFor(x => x.Items).NotNull().NotEmpty();
        RuleForEach(x => x.Items).NotNull();
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Id).NotEmpty());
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