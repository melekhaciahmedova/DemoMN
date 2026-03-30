
using FluentValidation;

namespace DemoMN.Application.Features.Valyutamezenneleris.Queries.CustomGet;

public sealed class GetValyutamezennelerisCustomValidator : AbstractValidator<GetValyutamezennelerisCustomQuery>
{
    public GetValyutamezennelerisCustomValidator()
    {
        RuleFor(x => x.QueryParams).NotNull();
        RuleFor(x => x.QueryParams.PageNumber).GreaterThan(0);
        RuleFor(x => x.QueryParams.PageSize).GreaterThan(0);
    }
}
