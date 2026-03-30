
using FluentValidation;

namespace DemoMN.Application.Features.Bankhesablari_Esases.Queries.CustomGet;

public sealed class GetBankhesablari_EsasByIdCustomValidator : AbstractValidator<GetBankhesablari_EsasByIdCustomQuery>
{
    public GetBankhesablari_EsasByIdCustomValidator()
    {
        RuleFor(x => x.Id).NotEmpty();
    }
}
