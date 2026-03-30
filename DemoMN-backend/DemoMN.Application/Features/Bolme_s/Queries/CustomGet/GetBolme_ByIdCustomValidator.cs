
using FluentValidation;

namespace DemoMN.Application.Features.Bolme_s.Queries.CustomGet;

public sealed class GetBolme_ByIdCustomValidator : AbstractValidator<GetBolme_ByIdCustomQuery>
{
    public GetBolme_ByIdCustomValidator()
    {
        RuleFor(x => x.Id).NotEmpty();
    }
}
