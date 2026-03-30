
using FluentValidation;

namespace DemoMN.Application.Features.Vezifeler_Esases.Queries.CustomGet;

public sealed class GetVezifeler_EsasesCustomValidator : AbstractValidator<GetVezifeler_EsasesCustomQuery>
{
    public GetVezifeler_EsasesCustomValidator()
    {
        RuleFor(x => x.QueryParams).NotNull();
        RuleFor(x => x.QueryParams.PageNumber).GreaterThan(0);
        RuleFor(x => x.QueryParams.PageSize).GreaterThan(0);
    }
}
