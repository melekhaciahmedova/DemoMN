using FluentValidation;

namespace DemoMN.Application.Features.Kontragentler_Umumimelumats.Commands.UpdateKontragentler_Umumimelumat;
public sealed class UpdateKontragentler_UmumimelumatValidator : AbstractValidator<UpdateKontragentler_UmumimelumatCommand>
{
    public UpdateKontragentler_UmumimelumatValidator()
    {
        RuleFor(x => x.Id).NotEmpty();
        RuleFor(x => x.Kodu).NotEmpty();
        RuleFor(x => x.Qeydiyyattarixi).NotNull();
        RuleFor(x => x.Qishuqadi).NotEmpty();
        RuleFor(x => x.Tevelludu).NotNull();
        RuleFor(x => x.Esasmenecer).NotEmpty();
        RuleFor(x => x.Seher).NotEmpty();
        RuleFor(x => x.VOEN).NotEmpty();
        RuleFor(x => x.ASK).NotEmpty();
        RuleFor(x => x.MTUTuzrekod).NotEmpty();
        RuleFor(x => x.Techizatci).NotNull();
        RuleFor(x => x.Musteri).NotNull();
        RuleFor(x => x.Sairmunasibetler).NotNull();
        RuleFor(x => x.Rabiteprovayderi).NotNull();
        RuleFor(x => x.EDVteqdimedir).NotNull();
        RuleFor(x => x.KontragentinNovuId).NotEmpty();
        RuleFor(x => x.CinsId).NotEmpty();
    }
}