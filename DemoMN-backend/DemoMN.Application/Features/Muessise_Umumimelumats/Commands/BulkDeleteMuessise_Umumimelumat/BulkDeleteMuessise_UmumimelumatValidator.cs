using FluentValidation;

namespace DemoMN.Application.Features.Muessise_Umumimelumats.Commands.BulkDeleteMuessise_Umumimelumat;

public sealed class BulkDeleteMuessise_UmumimelumatValidator : AbstractValidator<BulkDeleteMuessise_UmumimelumatCommand>
{
    public BulkDeleteMuessise_UmumimelumatValidator()
    {
        RuleFor(x => x.Ids).NotNull().NotEmpty();
        RuleForEach(x => x.Ids)
            .NotNull()
            .WithMessage("Id cannot be null");
    }
}