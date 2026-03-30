
using FluentValidation;

namespace DemoMN.Application.Features.ImzahuququolanSexsler_Esases.Queries.CustomGet;

public sealed class GetImzahuququolanSexsler_EsasByIdCustomValidator : AbstractValidator<GetImzahuququolanSexsler_EsasByIdCustomQuery>
{
    public GetImzahuququolanSexsler_EsasByIdCustomValidator()
    {
        RuleFor(x => x.Id).NotEmpty();
    }
}
