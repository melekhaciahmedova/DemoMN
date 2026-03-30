using FluentValidation;

namespace DemoMN.Application.Features.Muessise_Tabelimuessiselers.Commands.UpdateMuessise_Tabelimuessiseler;
public sealed class UpdateMuessise_TabelimuessiselerValidator : AbstractValidator<UpdateMuessise_TabelimuessiselerCommand>
{
    public UpdateMuessise_TabelimuessiselerValidator()
    {
        RuleFor(x => x.Id).NotEmpty();
        RuleFor(x => x.Tabelimuessiselerinadi).NotEmpty();
        RuleFor(x => x.VOEN).NotEmpty();
        RuleFor(x => x.Kodu).NotEmpty();
        RuleFor(x => x.Ardicilliq).NotEmpty();
        RuleFor(x => x.Serh).NotEmpty();
        RuleFor(x => x.Muessise_UmumimelumatId).NotEmpty();
    }
}