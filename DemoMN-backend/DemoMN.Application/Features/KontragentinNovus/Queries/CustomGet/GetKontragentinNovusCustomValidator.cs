
using FluentValidation;

namespace DemoMN.Application.Features.KontragentinNovus.Queries.CustomGet;

public sealed class GetKontragentinNovusCustomValidator : AbstractValidator<GetKontragentinNovusCustomQuery>
{
    public GetKontragentinNovusCustomValidator()
    {
        RuleFor(x => x.QueryParams).NotNull();
        RuleFor(x => x.QueryParams.PageNumber).GreaterThan(0);
        RuleFor(x => x.QueryParams.PageSize).GreaterThan(0);
    }
}
