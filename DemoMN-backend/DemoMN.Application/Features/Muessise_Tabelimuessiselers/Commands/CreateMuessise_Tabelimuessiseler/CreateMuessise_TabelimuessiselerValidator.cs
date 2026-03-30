using FluentValidation;

namespace DemoMN.Application.Features.Muessise_Tabelimuessiselers.Commands.CreateMuessise_Tabelimuessiseler
{
    public sealed class CreateMuessise_TabelimuessiselerValidator : AbstractValidator<CreateMuessise_TabelimuessiselerCommand>
    {
        public CreateMuessise_TabelimuessiselerValidator()
        {
            RuleFor(x => x.Tabelimuessiselerinadi).NotEmpty();
            RuleFor(x => x.VOEN).NotEmpty();
            RuleFor(x => x.Kodu).NotEmpty();
            RuleFor(x => x.Ardicilliq).NotEmpty();
            RuleFor(x => x.Serh).NotEmpty();
            RuleFor(x => x.Muessise_UmumimelumatId).NotEmpty();
        }
    }
}