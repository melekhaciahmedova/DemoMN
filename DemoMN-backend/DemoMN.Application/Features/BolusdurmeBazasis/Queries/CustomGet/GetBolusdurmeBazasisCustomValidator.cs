
using FluentValidation;

namespace DemoMN.Application.Features.BolusdurmeBazasis.Queries.CustomGet;

public sealed class GetBolusdurmeBazasisCustomValidator : AbstractValidator<GetBolusdurmeBazasisCustomQuery>
{
    public GetBolusdurmeBazasisCustomValidator()
    {
        RuleFor(x => x.QueryParams).NotNull();
        RuleFor(x => x.QueryParams.PageNumber).GreaterThan(0);
        RuleFor(x => x.QueryParams.PageSize).GreaterThan(0);
    }
}
