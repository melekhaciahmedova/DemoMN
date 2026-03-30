using FluentValidation;

namespace DemoMN.Application.Features.Muessise_Umumimelumats.Commands.BulkUpdateMuessise_Umumimelumat;

public sealed class BulkUpdateMuessise_UmumimelumatValidator : AbstractValidator<BulkUpdateMuessise_UmumimelumatCommand>
{
    public BulkUpdateMuessise_UmumimelumatValidator()
    {
        RuleFor(x => x.Items).NotNull().NotEmpty();
        RuleForEach(x => x.Items).NotNull();
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Id).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Nomre).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Kod).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Basmuessise).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.TextBox).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Fizikisexs).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.VOEN).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Prefiks).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.XIUXOninadi).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.XNKninadi).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Baskreditserencamcisininadi).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Baskreditserencamcisinininzibatikodu).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Qeydiyyattarixi).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.XNKninkodu).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Adlari_Adi).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Adlari_Qisaadi).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Adlari_Tamadi).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Adlari_Isadi).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Adlari_Ardicilliq).NotNull());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Adlari_Serh).NotEmpty());
    }
}