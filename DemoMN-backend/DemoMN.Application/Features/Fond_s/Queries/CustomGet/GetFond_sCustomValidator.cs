
using FluentValidation;

namespace DemoMN.Application.Features.Fond_s.Queries.CustomGet;

public sealed class GetFond_sCustomValidator : AbstractValidator<GetFond_sCustomQuery>
{
    public GetFond_sCustomValidator()
    {
        RuleFor(x => x.QueryParams).NotNull();
        RuleFor(x => x.QueryParams.PageNumber).GreaterThan(0);
        RuleFor(x => x.QueryParams.PageSize).GreaterThan(0);
    }
}
