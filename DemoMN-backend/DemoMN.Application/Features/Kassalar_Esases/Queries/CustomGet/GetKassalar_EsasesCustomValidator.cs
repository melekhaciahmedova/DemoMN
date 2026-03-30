
using FluentValidation;

namespace DemoMN.Application.Features.Kassalar_Esases.Queries.CustomGet;

public sealed class GetKassalar_EsasesCustomValidator : AbstractValidator<GetKassalar_EsasesCustomQuery>
{
    public GetKassalar_EsasesCustomValidator()
    {
        RuleFor(x => x.QueryParams).NotNull();
        RuleFor(x => x.QueryParams.PageNumber).GreaterThan(0);
        RuleFor(x => x.QueryParams.PageSize).GreaterThan(0);
    }
}
