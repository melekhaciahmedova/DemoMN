
using FluentValidation;

namespace DemoMN.Application.Features.Catalog69c9533c035ef67479d606c9_Esases.Queries.CustomGet;

public sealed class GetCatalog69c9533c035ef67479d606c9_EsasesCustomValidator : AbstractValidator<GetCatalog69c9533c035ef67479d606c9_EsasesCustomQuery>
{
    public GetCatalog69c9533c035ef67479d606c9_EsasesCustomValidator()
    {
        RuleFor(x => x.QueryParams).NotNull();
        RuleFor(x => x.QueryParams.PageNumber).GreaterThan(0);
        RuleFor(x => x.QueryParams.PageSize).GreaterThan(0);
    }
}
