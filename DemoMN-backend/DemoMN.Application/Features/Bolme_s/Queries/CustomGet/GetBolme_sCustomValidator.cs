
using FluentValidation;

namespace DemoMN.Application.Features.Bolme_s.Queries.CustomGet;

public sealed class GetBolme_sCustomValidator : AbstractValidator<GetBolme_sCustomQuery>
{
    public GetBolme_sCustomValidator()
    {
        RuleFor(x => x.QueryParams).NotNull();
        RuleFor(x => x.QueryParams.PageNumber).GreaterThan(0);
        RuleFor(x => x.QueryParams.PageSize).GreaterThan(0);
    }
}
