
using FluentValidation;

namespace DemoMN.Application.Features.Cinses.Queries.CustomGet;

public sealed class GetCinsesCustomValidator : AbstractValidator<GetCinsesCustomQuery>
{
    public GetCinsesCustomValidator()
    {
        RuleFor(x => x.QueryParams).NotNull();
        RuleFor(x => x.QueryParams.PageNumber).GreaterThan(0);
        RuleFor(x => x.QueryParams.PageSize).GreaterThan(0);
    }
}
