
using FluentValidation;

namespace DemoMN.Application.Features.Valyutalar_Esases.Queries.CustomGet;

public sealed class GetValyutalar_EsasesCustomValidator : AbstractValidator<GetValyutalar_EsasesCustomQuery>
{
    public GetValyutalar_EsasesCustomValidator()
    {
        RuleFor(x => x.QueryParams).NotNull();
        RuleFor(x => x.QueryParams.PageNumber).GreaterThan(0);
        RuleFor(x => x.QueryParams.PageSize).GreaterThan(0);
    }
}
