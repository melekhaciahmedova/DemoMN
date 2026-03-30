using FluentValidation;

namespace DemoMN.Application.Features.Fond_s.Commands.BulkDeleteFond_;

public sealed class BulkDeleteFond_Validator : AbstractValidator<BulkDeleteFond_Command>
{
    public BulkDeleteFond_Validator()
    {
        RuleFor(x => x.Ids).NotNull().NotEmpty();
        RuleForEach(x => x.Ids)
            .NotNull()
            .WithMessage("Id cannot be null");
    }
}