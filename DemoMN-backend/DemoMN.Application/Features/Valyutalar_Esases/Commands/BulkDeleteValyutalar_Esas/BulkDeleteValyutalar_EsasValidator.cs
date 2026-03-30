using FluentValidation;

namespace DemoMN.Application.Features.Valyutalar_Esases.Commands.BulkDeleteValyutalar_Esas;

public sealed class BulkDeleteValyutalar_EsasValidator : AbstractValidator<BulkDeleteValyutalar_EsasCommand>
{
    public BulkDeleteValyutalar_EsasValidator()
    {
        RuleFor(x => x.Ids).NotNull().NotEmpty();
        RuleForEach(x => x.Ids)
            .NotNull()
            .WithMessage("Id cannot be null");
    }
}