using FluentValidation;

namespace DemoMN.Application.Features.Valyutalar_Esases.Commands.BulkUpdateValyutalar_Esas;

public sealed class BulkUpdateValyutalar_EsasValidator : AbstractValidator<BulkUpdateValyutalar_EsasCommand>
{
    public BulkUpdateValyutalar_EsasValidator()
    {
        RuleFor(x => x.Items).NotNull().NotEmpty();
        RuleForEach(x => x.Items).NotNull();
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Id).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Valyutaninadi).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Reqemsalkod).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Simvolkodu).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Eliledaxiledilir).NotNull());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Internetdenyuklenir).NotNull());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Basqavalyutaninmezennesiilebaglidir).NotNull());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Dusturuzrehesablanir).NotNull());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Elaveedilmismebleg).NotNull());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Bir).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Bes).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Iki).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Bir_).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Iki_).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Bes_).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.TextBox).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.TextBox1).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Mebleginsozleyazilmamisali_Mebleg).NotNull());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Mebleginsozleyazilmamisali_Mebleginyazilisi).NotEmpty());
    }
}