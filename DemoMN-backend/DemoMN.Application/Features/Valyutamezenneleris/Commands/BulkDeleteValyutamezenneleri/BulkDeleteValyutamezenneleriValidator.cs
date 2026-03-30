using FluentValidation;

namespace DemoMN.Application.Features.Valyutamezenneleris.Commands.BulkDeleteValyutamezenneleri;

public sealed class BulkDeleteValyutamezenneleriValidator : AbstractValidator<BulkDeleteValyutamezenneleriCommand>
{
    public BulkDeleteValyutamezenneleriValidator()
    {
        RuleFor(x => x.Ids).NotNull().NotEmpty();
        RuleForEach(x => x.Ids)
            .NotNull()
            .WithMessage("Id cannot be null");
    }
}