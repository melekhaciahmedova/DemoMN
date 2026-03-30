
using FluentValidation;

namespace DemoMN.Application.Features.Teserrufatemeliyyatlari_Esases.Queries.CustomGet;

public sealed class GetTeserrufatemeliyyatlari_EsasesCustomValidator : AbstractValidator<GetTeserrufatemeliyyatlari_EsasesCustomQuery>
{
    public GetTeserrufatemeliyyatlari_EsasesCustomValidator()
    {
        RuleFor(x => x.QueryParams).NotNull();
        RuleFor(x => x.QueryParams.PageNumber).GreaterThan(0);
        RuleFor(x => x.QueryParams.PageSize).GreaterThan(0);
    }
}
