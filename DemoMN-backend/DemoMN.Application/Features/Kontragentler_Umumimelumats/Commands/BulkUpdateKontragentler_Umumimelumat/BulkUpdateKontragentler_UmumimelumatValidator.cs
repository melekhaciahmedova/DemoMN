using FluentValidation;

namespace DemoMN.Application.Features.Kontragentler_Umumimelumats.Commands.BulkUpdateKontragentler_Umumimelumat;

public sealed class BulkUpdateKontragentler_UmumimelumatValidator : AbstractValidator<BulkUpdateKontragentler_UmumimelumatCommand>
{
    public BulkUpdateKontragentler_UmumimelumatValidator()
    {
        RuleFor(x => x.Items).NotNull().NotEmpty();
        RuleForEach(x => x.Items).NotNull();
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Id).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Kodu).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Qeydiyyattarixi).NotNull());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Qishuqadi).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Tevelludu).NotNull());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Esasmenecer).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Seher).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.VOEN).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.ASK).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.MTUTuzrekod).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Techizatci).NotNull());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Musteri).NotNull());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Sairmunasibetler).NotNull());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Rabiteprovayderi).NotNull());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.EDVteqdimedir).NotNull());
    }
}