
using FluentValidation;

namespace DemoMN.Application.Features.Valyutamezenneleris.Queries.CustomGet;

public sealed class GetValyutamezenneleriByIdCustomValidator : AbstractValidator<GetValyutamezenneleriByIdCustomQuery>
{
    public GetValyutamezenneleriByIdCustomValidator()
    {
        RuleFor(x => x.Id).NotEmpty();
    }
}
