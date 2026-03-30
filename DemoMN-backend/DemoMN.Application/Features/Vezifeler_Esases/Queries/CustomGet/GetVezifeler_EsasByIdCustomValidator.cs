
using FluentValidation;

namespace DemoMN.Application.Features.Vezifeler_Esases.Queries.CustomGet;

public sealed class GetVezifeler_EsasByIdCustomValidator : AbstractValidator<GetVezifeler_EsasByIdCustomQuery>
{
    public GetVezifeler_EsasByIdCustomValidator()
    {
        RuleFor(x => x.Id).NotEmpty();
    }
}
