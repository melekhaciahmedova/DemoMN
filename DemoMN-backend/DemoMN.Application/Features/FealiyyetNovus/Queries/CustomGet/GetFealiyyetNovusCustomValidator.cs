
using FluentValidation;

namespace DemoMN.Application.Features.FealiyyetNovus.Queries.CustomGet;

public sealed class GetFealiyyetNovusCustomValidator : AbstractValidator<GetFealiyyetNovusCustomQuery>
{
    public GetFealiyyetNovusCustomValidator()
    {
        RuleFor(x => x.QueryParams).NotNull();
        RuleFor(x => x.QueryParams.PageNumber).GreaterThan(0);
        RuleFor(x => x.QueryParams.PageSize).GreaterThan(0);
    }
}
