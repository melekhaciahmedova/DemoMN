
using FluentValidation;

namespace DemoMN.Application.Features.FealiyyetNovus.Queries.CustomGet;

public sealed class GetFealiyyetNovuByIdCustomValidator : AbstractValidator<GetFealiyyetNovuByIdCustomQuery>
{
    public GetFealiyyetNovuByIdCustomValidator()
    {
        RuleFor(x => x.Id).NotEmpty();
    }
}
