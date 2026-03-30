using FluentValidation;

namespace DemoMN.Application.Features.Bolme_s.Commands.BulkDeleteBolme_;

public sealed class BulkDeleteBolme_Validator : AbstractValidator<BulkDeleteBolme_Command>
{
    public BulkDeleteBolme_Validator()
    {
        RuleFor(x => x.Ids).NotNull().NotEmpty();
        RuleForEach(x => x.Ids)
            .NotNull()
            .WithMessage("Id cannot be null");
    }
}