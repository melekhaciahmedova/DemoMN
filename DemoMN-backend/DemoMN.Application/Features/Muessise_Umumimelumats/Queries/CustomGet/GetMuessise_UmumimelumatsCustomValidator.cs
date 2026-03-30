
using FluentValidation;

namespace DemoMN.Application.Features.Muessise_Umumimelumats.Queries.CustomGet;

public sealed class GetMuessise_UmumimelumatsCustomValidator : AbstractValidator<GetMuessise_UmumimelumatsCustomQuery>
{
    public GetMuessise_UmumimelumatsCustomValidator()
    {
        RuleFor(x => x.QueryParams).NotNull();
        RuleFor(x => x.QueryParams.PageNumber).GreaterThan(0);
        RuleFor(x => x.QueryParams.PageSize).GreaterThan(0);
    }
}
