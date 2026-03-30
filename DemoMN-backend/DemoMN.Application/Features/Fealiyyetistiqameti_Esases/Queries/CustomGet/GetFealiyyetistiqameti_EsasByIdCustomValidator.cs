
using FluentValidation;

namespace DemoMN.Application.Features.Fealiyyetistiqameti_Esases.Queries.CustomGet;

public sealed class GetFealiyyetistiqameti_EsasByIdCustomValidator : AbstractValidator<GetFealiyyetistiqameti_EsasByIdCustomQuery>
{
    public GetFealiyyetistiqameti_EsasByIdCustomValidator()
    {
        RuleFor(x => x.Id).NotEmpty();
    }
}
