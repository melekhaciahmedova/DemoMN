
using FluentValidation;

namespace DemoMN.Application.Features.Budceproqramininkodlari_s.Queries.CustomGet;

public sealed class GetBudceproqramininkodlari_ByIdCustomValidator : AbstractValidator<GetBudceproqramininkodlari_ByIdCustomQuery>
{
    public GetBudceproqramininkodlari_ByIdCustomValidator()
    {
        RuleFor(x => x.Id).NotEmpty();
    }
}
