
using FluentValidation;

namespace DemoMN.Application.Features.Catalog69c965fb035ef67479d606ca_Esases.Queries.CustomGet;

public sealed class GetCatalog69c965fb035ef67479d606ca_EsasByIdCustomValidator : AbstractValidator<GetCatalog69c965fb035ef67479d606ca_EsasByIdCustomQuery>
{
    public GetCatalog69c965fb035ef67479d606ca_EsasByIdCustomValidator()
    {
        RuleFor(x => x.Id).NotEmpty();
    }
}
