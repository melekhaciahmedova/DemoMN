
using FluentValidation;

namespace DemoMN.Application.Features.Dovriliks.Queries.CustomGet;

public sealed class GetDovriliksCustomValidator : AbstractValidator<GetDovriliksCustomQuery>
{
    public GetDovriliksCustomValidator()
    {
        RuleFor(x => x.QueryParams).NotNull();
        RuleFor(x => x.QueryParams.PageNumber).GreaterThan(0);
        RuleFor(x => x.QueryParams.PageSize).GreaterThan(0);
    }
}
