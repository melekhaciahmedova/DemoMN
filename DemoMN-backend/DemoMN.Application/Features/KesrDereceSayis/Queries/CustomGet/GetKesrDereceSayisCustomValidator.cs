
using FluentValidation;

namespace DemoMN.Application.Features.KesrDereceSayis.Queries.CustomGet;

public sealed class GetKesrDereceSayisCustomValidator : AbstractValidator<GetKesrDereceSayisCustomQuery>
{
    public GetKesrDereceSayisCustomValidator()
    {
        RuleFor(x => x.QueryParams).NotNull();
        RuleFor(x => x.QueryParams.PageNumber).GreaterThan(0);
        RuleFor(x => x.QueryParams.PageSize).GreaterThan(0);
    }
}
