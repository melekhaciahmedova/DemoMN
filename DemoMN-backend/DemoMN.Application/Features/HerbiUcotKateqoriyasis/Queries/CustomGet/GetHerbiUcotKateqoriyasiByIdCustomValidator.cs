
using FluentValidation;

namespace DemoMN.Application.Features.HerbiUcotKateqoriyasis.Queries.CustomGet;

public sealed class GetHerbiUcotKateqoriyasiByIdCustomValidator : AbstractValidator<GetHerbiUcotKateqoriyasiByIdCustomQuery>
{
    public GetHerbiUcotKateqoriyasiByIdCustomValidator()
    {
        RuleFor(x => x.Id).NotEmpty();
    }
}
