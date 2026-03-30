
using FluentValidation;

namespace DemoMN.Application.Features.Valyutalar_Esases.Queries.CustomGet;

public sealed class GetValyutalar_EsasByIdCustomValidator : AbstractValidator<GetValyutalar_EsasByIdCustomQuery>
{
    public GetValyutalar_EsasByIdCustomValidator()
    {
        RuleFor(x => x.Id).NotEmpty();
    }
}
