using FluentValidation;

namespace DemoMN.Application.Features.Teserrufatemeliyyatlari_Esases.Commands.BulkDeleteTeserrufatemeliyyatlari_Esas;

public sealed class BulkDeleteTeserrufatemeliyyatlari_EsasValidator : AbstractValidator<BulkDeleteTeserrufatemeliyyatlari_EsasCommand>
{
    public BulkDeleteTeserrufatemeliyyatlari_EsasValidator()
    {
        RuleFor(x => x.Ids).NotNull().NotEmpty();
        RuleForEach(x => x.Ids)
            .NotNull()
            .WithMessage("Id cannot be null");
    }
}