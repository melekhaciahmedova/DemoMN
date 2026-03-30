
using FluentValidation;

namespace DemoMN.Application.Features.BolusdurmeBazasis.Queries.CustomGet;

public sealed class GetBolusdurmeBazasiByIdCustomValidator : AbstractValidator<GetBolusdurmeBazasiByIdCustomQuery>
{
    public GetBolusdurmeBazasiByIdCustomValidator()
    {
        RuleFor(x => x.Id).NotEmpty();
    }
}
