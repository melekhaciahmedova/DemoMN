using FluentValidation;

namespace DemoMN.Application.Features.Muessise_Tabelimuessiselers.Commands.DeleteMuessise_Tabelimuessiseler;
public class DeleteMuessise_TabelimuessiselerValidator : AbstractValidator<DeleteMuessise_TabelimuessiselerCommand>
{
    public DeleteMuessise_TabelimuessiselerValidator()
    {
        RuleFor(x => x.Id).NotEmpty();
    }
}