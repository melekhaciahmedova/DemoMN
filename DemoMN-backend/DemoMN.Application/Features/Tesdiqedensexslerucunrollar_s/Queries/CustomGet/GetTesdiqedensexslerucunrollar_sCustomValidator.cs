
using FluentValidation;

namespace DemoMN.Application.Features.Tesdiqedensexslerucunrollar_s.Queries.CustomGet;

public sealed class GetTesdiqedensexslerucunrollar_sCustomValidator : AbstractValidator<GetTesdiqedensexslerucunrollar_sCustomQuery>
{
    public GetTesdiqedensexslerucunrollar_sCustomValidator()
    {
        RuleFor(x => x.QueryParams).NotNull();
        RuleFor(x => x.QueryParams.PageNumber).GreaterThan(0);
        RuleFor(x => x.QueryParams.PageSize).GreaterThan(0);
    }
}
