
using FluentValidation;

namespace DemoMN.Application.Features.Bankhesablari_Esases.Queries.CustomGet;

public sealed class GetBankhesablari_EsasesCustomValidator : AbstractValidator<GetBankhesablari_EsasesCustomQuery>
{
    public GetBankhesablari_EsasesCustomValidator()
    {
        RuleFor(x => x.QueryParams).NotNull();
        RuleFor(x => x.QueryParams.PageNumber).GreaterThan(0);
        RuleFor(x => x.QueryParams.PageSize).GreaterThan(0);
    }
}
