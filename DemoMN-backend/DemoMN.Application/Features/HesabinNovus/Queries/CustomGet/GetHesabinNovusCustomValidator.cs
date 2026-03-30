
using FluentValidation;

namespace DemoMN.Application.Features.HesabinNovus.Queries.CustomGet;

public sealed class GetHesabinNovusCustomValidator : AbstractValidator<GetHesabinNovusCustomQuery>
{
    public GetHesabinNovusCustomValidator()
    {
        RuleFor(x => x.QueryParams).NotNull();
        RuleFor(x => x.QueryParams.PageNumber).GreaterThan(0);
        RuleFor(x => x.QueryParams.PageSize).GreaterThan(0);
    }
}
