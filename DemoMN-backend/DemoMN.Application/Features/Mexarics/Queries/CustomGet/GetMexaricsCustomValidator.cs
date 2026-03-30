
using FluentValidation;

namespace DemoMN.Application.Features.Mexarics.Queries.CustomGet;

public sealed class GetMexaricsCustomValidator : AbstractValidator<GetMexaricsCustomQuery>
{
    public GetMexaricsCustomValidator()
    {
        RuleFor(x => x.QueryParams).NotNull();
        RuleFor(x => x.QueryParams.PageNumber).GreaterThan(0);
        RuleFor(x => x.QueryParams.PageSize).GreaterThan(0);
    }
}
