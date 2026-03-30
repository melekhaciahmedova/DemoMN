
using FluentValidation;

namespace DemoMN.Application.Features.Medaxils.Queries.CustomGet;

public sealed class GetMedaxilsCustomValidator : AbstractValidator<GetMedaxilsCustomQuery>
{
    public GetMedaxilsCustomValidator()
    {
        RuleFor(x => x.QueryParams).NotNull();
        RuleFor(x => x.QueryParams.PageNumber).GreaterThan(0);
        RuleFor(x => x.QueryParams.PageSize).GreaterThan(0);
    }
}
