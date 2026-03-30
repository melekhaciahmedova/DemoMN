
using FluentValidation;

namespace DemoMN.Application.Features.Novs.Queries.CustomGet;

public sealed class GetNovsCustomValidator : AbstractValidator<GetNovsCustomQuery>
{
    public GetNovsCustomValidator()
    {
        RuleFor(x => x.QueryParams).NotNull();
        RuleFor(x => x.QueryParams.PageNumber).GreaterThan(0);
        RuleFor(x => x.QueryParams.PageSize).GreaterThan(0);
    }
}
