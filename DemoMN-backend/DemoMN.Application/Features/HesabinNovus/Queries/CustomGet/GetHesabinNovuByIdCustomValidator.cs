
using FluentValidation;

namespace DemoMN.Application.Features.HesabinNovus.Queries.CustomGet;

public sealed class GetHesabinNovuByIdCustomValidator : AbstractValidator<GetHesabinNovuByIdCustomQuery>
{
    public GetHesabinNovuByIdCustomValidator()
    {
        RuleFor(x => x.Id).NotEmpty();
    }
}
