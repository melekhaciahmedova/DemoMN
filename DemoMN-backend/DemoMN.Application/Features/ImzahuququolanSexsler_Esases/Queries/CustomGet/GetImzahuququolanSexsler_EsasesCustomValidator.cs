
using FluentValidation;

namespace DemoMN.Application.Features.ImzahuququolanSexsler_Esases.Queries.CustomGet;

public sealed class GetImzahuququolanSexsler_EsasesCustomValidator : AbstractValidator<GetImzahuququolanSexsler_EsasesCustomQuery>
{
    public GetImzahuququolanSexsler_EsasesCustomValidator()
    {
        RuleFor(x => x.QueryParams).NotNull();
        RuleFor(x => x.QueryParams.PageNumber).GreaterThan(0);
        RuleFor(x => x.QueryParams.PageSize).GreaterThan(0);
    }
}
