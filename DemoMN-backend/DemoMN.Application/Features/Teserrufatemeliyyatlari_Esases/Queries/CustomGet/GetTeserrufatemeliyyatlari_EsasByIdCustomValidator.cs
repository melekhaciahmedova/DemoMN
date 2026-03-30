
using FluentValidation;

namespace DemoMN.Application.Features.Teserrufatemeliyyatlari_Esases.Queries.CustomGet;

public sealed class GetTeserrufatemeliyyatlari_EsasByIdCustomValidator : AbstractValidator<GetTeserrufatemeliyyatlari_EsasByIdCustomQuery>
{
    public GetTeserrufatemeliyyatlari_EsasByIdCustomValidator()
    {
        RuleFor(x => x.Id).NotEmpty();
    }
}
