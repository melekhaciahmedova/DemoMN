
using FluentValidation;

namespace DemoMN.Application.Features.FerqlerNovus.Queries.CustomGet;

public sealed class GetFerqlerNovusCustomValidator : AbstractValidator<GetFerqlerNovusCustomQuery>
{
    public GetFerqlerNovusCustomValidator()
    {
        RuleFor(x => x.QueryParams).NotNull();
        RuleFor(x => x.QueryParams.PageNumber).GreaterThan(0);
        RuleFor(x => x.QueryParams.PageSize).GreaterThan(0);
    }
}
