using FluentValidation;

namespace DemoMN.Application.Features.Kassalar_Esases.Commands.DeleteKassalar_Esas;
public class DeleteKassalar_EsasValidator : AbstractValidator<DeleteKassalar_EsasCommand>
{
    public DeleteKassalar_EsasValidator()
    {
        RuleFor(x => x.Id).NotEmpty();
    }
}