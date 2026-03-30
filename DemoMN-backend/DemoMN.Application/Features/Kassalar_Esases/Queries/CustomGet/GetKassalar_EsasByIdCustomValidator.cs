
using FluentValidation;

namespace DemoMN.Application.Features.Kassalar_Esases.Queries.CustomGet;

public sealed class GetKassalar_EsasByIdCustomValidator : AbstractValidator<GetKassalar_EsasByIdCustomQuery>
{
    public GetKassalar_EsasByIdCustomValidator()
    {
        RuleFor(x => x.Id).NotEmpty();
    }
}
