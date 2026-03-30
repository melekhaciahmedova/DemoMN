
using FluentValidation;

namespace DemoMN.Application.Features.FerqlerNovus.Queries.CustomGet;

public sealed class GetFerqlerNovuByIdCustomValidator : AbstractValidator<GetFerqlerNovuByIdCustomQuery>
{
    public GetFerqlerNovuByIdCustomValidator()
    {
        RuleFor(x => x.Id).NotEmpty();
    }
}
