
using FluentValidation;

namespace DemoMN.Application.Features.Budceproqramininkodlari_s.Queries.CustomGet;

public sealed class GetBudceproqramininkodlari_sCustomValidator : AbstractValidator<GetBudceproqramininkodlari_sCustomQuery>
{
    public GetBudceproqramininkodlari_sCustomValidator()
    {
        RuleFor(x => x.QueryParams).NotNull();
        RuleFor(x => x.QueryParams.PageNumber).GreaterThan(0);
        RuleFor(x => x.QueryParams.PageSize).GreaterThan(0);
    }
}
