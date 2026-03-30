using FluentValidation;

namespace DemoMN.Application.Features.Muessise_Umumimelumats.Commands.CreateMuessise_Umumimelumat
{
    public sealed class CreateMuessise_UmumimelumatValidator : AbstractValidator<CreateMuessise_UmumimelumatCommand>
    {
        public CreateMuessise_UmumimelumatValidator()
        {
            RuleFor(x => x.Nomre).NotEmpty();
            RuleFor(x => x.Kod).NotEmpty();
            RuleFor(x => x.Basmuessise).NotEmpty();
            RuleFor(x => x.TextBox).NotEmpty();
            RuleFor(x => x.Fizikisexs).NotEmpty();
            RuleFor(x => x.VOEN).NotEmpty();
            RuleFor(x => x.Prefiks).NotEmpty();
            RuleFor(x => x.XIUXOninadi).NotEmpty();
            RuleFor(x => x.XNKninadi).NotEmpty();
            RuleFor(x => x.Baskreditserencamcisininadi).NotEmpty();
            RuleFor(x => x.Baskreditserencamcisinininzibatikodu).NotEmpty();
            RuleFor(x => x.Qeydiyyattarixi).NotEmpty();
            RuleFor(x => x.XNKninkodu).NotEmpty();
            RuleFor(x => x.Adlari_Adi).NotEmpty();
            RuleFor(x => x.Adlari_Qisaadi).NotEmpty();
            RuleFor(x => x.Adlari_Tamadi).NotEmpty();
            RuleFor(x => x.Adlari_Isadi).NotEmpty();
            RuleFor(x => x.Adlari_Ardicilliq).NotNull();
            RuleFor(x => x.Adlari_Serh).NotEmpty();
            RuleFor(x => x.NovId).NotEmpty();
        }
    }
}