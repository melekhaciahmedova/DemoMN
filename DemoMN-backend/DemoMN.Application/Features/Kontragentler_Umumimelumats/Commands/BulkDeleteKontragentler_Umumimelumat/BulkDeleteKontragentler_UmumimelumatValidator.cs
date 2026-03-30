using FluentValidation;

namespace DemoMN.Application.Features.Kontragentler_Umumimelumats.Commands.BulkDeleteKontragentler_Umumimelumat;

public sealed class BulkDeleteKontragentler_UmumimelumatValidator : AbstractValidator<BulkDeleteKontragentler_UmumimelumatCommand>
{
    public BulkDeleteKontragentler_UmumimelumatValidator()
    {
        RuleFor(x => x.Ids).NotNull().NotEmpty();
        RuleForEach(x => x.Ids)
            .NotNull()
            .WithMessage("Id cannot be null");
    }
}