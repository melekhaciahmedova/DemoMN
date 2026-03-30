
using FluentValidation;

namespace DemoMN.Application.Features.Catalog69c965fb035ef67479d606ca_Esases.Queries.CustomGet;

public sealed class GetCatalog69c965fb035ef67479d606ca_EsasesCustomValidator : AbstractValidator<GetCatalog69c965fb035ef67479d606ca_EsasesCustomQuery>
{
    public GetCatalog69c965fb035ef67479d606ca_EsasesCustomValidator()
    {
        RuleFor(x => x.QueryParams).NotNull();
        RuleFor(x => x.QueryParams.PageNumber).GreaterThan(0);
        RuleFor(x => x.QueryParams.PageSize).GreaterThan(0);
    }
}
