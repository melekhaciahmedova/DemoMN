using FluentValidation;

namespace DemoMN.Application.Features.Bankhesablari_Esases.Commands.BulkDeleteBankhesablari_Esas;

public sealed class BulkDeleteBankhesablari_EsasValidator : AbstractValidator<BulkDeleteBankhesablari_EsasCommand>
{
    public BulkDeleteBankhesablari_EsasValidator()
    {
        RuleFor(x => x.Ids).NotNull().NotEmpty();
        RuleForEach(x => x.Ids)
            .NotNull()
            .WithMessage("Id cannot be null");
    }
}