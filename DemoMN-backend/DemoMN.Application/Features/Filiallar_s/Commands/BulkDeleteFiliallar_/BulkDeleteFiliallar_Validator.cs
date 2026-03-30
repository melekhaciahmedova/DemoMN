using FluentValidation;

namespace DemoMN.Application.Features.Filiallar_s.Commands.BulkDeleteFiliallar_;

public sealed class BulkDeleteFiliallar_Validator : AbstractValidator<BulkDeleteFiliallar_Command>
{
    public BulkDeleteFiliallar_Validator()
    {
        RuleFor(x => x.Ids).NotNull().NotEmpty();
        RuleForEach(x => x.Ids)
            .NotNull()
            .WithMessage("Id cannot be null");
    }
}