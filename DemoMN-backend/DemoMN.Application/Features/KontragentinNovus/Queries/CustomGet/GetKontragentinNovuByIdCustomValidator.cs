
using FluentValidation;

namespace DemoMN.Application.Features.KontragentinNovus.Queries.CustomGet;

public sealed class GetKontragentinNovuByIdCustomValidator : AbstractValidator<GetKontragentinNovuByIdCustomQuery>
{
    public GetKontragentinNovuByIdCustomValidator()
    {
        RuleFor(x => x.Id).NotEmpty();
    }
}
