using FluentValidation;

namespace DemoMN.Application.Features.Kontragentler_Umumimelumats.Commands.DeleteKontragentler_Umumimelumat;
public class DeleteKontragentler_UmumimelumatValidator : AbstractValidator<DeleteKontragentler_UmumimelumatCommand>
{
    public DeleteKontragentler_UmumimelumatValidator()
    {
        RuleFor(x => x.Id).NotEmpty();
    }
}