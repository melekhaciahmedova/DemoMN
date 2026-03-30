
using FluentValidation;

namespace DemoMN.Application.Features.Fealiyyetistiqameti_Esases.Queries.CustomGet;

public sealed class GetFealiyyetistiqameti_EsasesCustomValidator : AbstractValidator<GetFealiyyetistiqameti_EsasesCustomQuery>
{
    public GetFealiyyetistiqameti_EsasesCustomValidator()
    {
        RuleFor(x => x.QueryParams).NotNull();
        RuleFor(x => x.QueryParams.PageNumber).GreaterThan(0);
        RuleFor(x => x.QueryParams.PageSize).GreaterThan(0);
    }
}
