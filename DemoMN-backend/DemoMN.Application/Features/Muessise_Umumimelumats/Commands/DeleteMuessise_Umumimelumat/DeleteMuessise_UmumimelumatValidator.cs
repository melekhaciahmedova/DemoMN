using FluentValidation;

namespace DemoMN.Application.Features.Muessise_Umumimelumats.Commands.DeleteMuessise_Umumimelumat;
public class DeleteMuessise_UmumimelumatValidator : AbstractValidator<DeleteMuessise_UmumimelumatCommand>
{
    public DeleteMuessise_UmumimelumatValidator()
    {
        RuleFor(x => x.Id).NotEmpty();
    }
}