
using FluentValidation;

namespace DemoMN.Application.Features.Muessise_Tabelimuessiselers.Queries.CustomGet;

public sealed class GetMuessise_TabelimuessiselerByIdCustomValidator : AbstractValidator<GetMuessise_TabelimuessiselerByIdCustomQuery>
{
    public GetMuessise_TabelimuessiselerByIdCustomValidator()
    {
        RuleFor(x => x.Id).NotEmpty();
    }
}
