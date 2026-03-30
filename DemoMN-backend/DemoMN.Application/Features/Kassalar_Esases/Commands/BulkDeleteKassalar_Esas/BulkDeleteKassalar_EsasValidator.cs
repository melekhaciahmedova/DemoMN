using FluentValidation;

namespace DemoMN.Application.Features.Kassalar_Esases.Commands.BulkDeleteKassalar_Esas;

public sealed class BulkDeleteKassalar_EsasValidator : AbstractValidator<BulkDeleteKassalar_EsasCommand>
{
    public BulkDeleteKassalar_EsasValidator()
    {
        RuleFor(x => x.Ids).NotNull().NotEmpty();
        RuleForEach(x => x.Ids)
            .NotNull()
            .WithMessage("Id cannot be null");
    }
}