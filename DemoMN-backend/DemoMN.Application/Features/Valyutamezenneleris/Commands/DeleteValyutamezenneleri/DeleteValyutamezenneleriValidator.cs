using FluentValidation;

namespace DemoMN.Application.Features.Valyutamezenneleris.Commands.DeleteValyutamezenneleri;
public class DeleteValyutamezenneleriValidator : AbstractValidator<DeleteValyutamezenneleriCommand>
{
    public DeleteValyutamezenneleriValidator()
    {
        RuleFor(x => x.Id).NotEmpty();
    }
}