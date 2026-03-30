
using FluentValidation;

namespace DemoMN.Application.Features.TeskilatiHuquqiFormalars.Queries.CustomGet;

public sealed class GetTeskilatiHuquqiFormalarsCustomValidator : AbstractValidator<GetTeskilatiHuquqiFormalarsCustomQuery>
{
    public GetTeskilatiHuquqiFormalarsCustomValidator()
    {
        RuleFor(x => x.QueryParams).NotNull();
        RuleFor(x => x.QueryParams.PageNumber).GreaterThan(0);
        RuleFor(x => x.QueryParams.PageSize).GreaterThan(0);
    }
}
