
using FluentValidation;

namespace DemoMN.Application.Features.Catalog69c9533c035ef67479d606c9_Esases.Queries.CustomGet;

public sealed class GetCatalog69c9533c035ef67479d606c9_EsasByIdCustomValidator : AbstractValidator<GetCatalog69c9533c035ef67479d606c9_EsasByIdCustomQuery>
{
    public GetCatalog69c9533c035ef67479d606c9_EsasByIdCustomValidator()
    {
        RuleFor(x => x.Id).NotEmpty();
    }
}
