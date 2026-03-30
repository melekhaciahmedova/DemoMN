
using FluentValidation;

namespace DemoMN.Application.Features.Kontragentler_Umumimelumats.Queries.CustomGet;

public sealed class GetKontragentler_UmumimelumatsCustomValidator : AbstractValidator<GetKontragentler_UmumimelumatsCustomQuery>
{
    public GetKontragentler_UmumimelumatsCustomValidator()
    {
        RuleFor(x => x.QueryParams).NotNull();
        RuleFor(x => x.QueryParams.PageNumber).GreaterThan(0);
        RuleFor(x => x.QueryParams.PageSize).GreaterThan(0);
    }
}
