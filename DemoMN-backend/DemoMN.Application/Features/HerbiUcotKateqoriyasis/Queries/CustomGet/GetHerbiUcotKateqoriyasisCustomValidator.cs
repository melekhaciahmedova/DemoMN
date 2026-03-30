
using FluentValidation;

namespace DemoMN.Application.Features.HerbiUcotKateqoriyasis.Queries.CustomGet;

public sealed class GetHerbiUcotKateqoriyasisCustomValidator : AbstractValidator<GetHerbiUcotKateqoriyasisCustomQuery>
{
    public GetHerbiUcotKateqoriyasisCustomValidator()
    {
        RuleFor(x => x.QueryParams).NotNull();
        RuleFor(x => x.QueryParams.PageNumber).GreaterThan(0);
        RuleFor(x => x.QueryParams.PageSize).GreaterThan(0);
    }
}
