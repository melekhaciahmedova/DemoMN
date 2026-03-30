using FluentValidation;

namespace DemoMN.Application.Features.Vezifeler_Esases.Commands.BulkDeleteVezifeler_Esas;

public sealed class BulkDeleteVezifeler_EsasValidator : AbstractValidator<BulkDeleteVezifeler_EsasCommand>
{
    public BulkDeleteVezifeler_EsasValidator()
    {
        RuleFor(x => x.Ids).NotNull().NotEmpty();
        RuleForEach(x => x.Ids)
            .NotNull()
            .WithMessage("Id cannot be null");
    }
}