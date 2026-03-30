
using FluentValidation;

namespace DemoMN.Application.Features.Filiallar_s.Queries.CustomGet;

public sealed class GetFiliallar_sCustomValidator : AbstractValidator<GetFiliallar_sCustomQuery>
{
    public GetFiliallar_sCustomValidator()
    {
        RuleFor(x => x.QueryParams).NotNull();
        RuleFor(x => x.QueryParams.PageNumber).GreaterThan(0);
        RuleFor(x => x.QueryParams.PageSize).GreaterThan(0);
    }
}
