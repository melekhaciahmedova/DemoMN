using FluentValidation;

namespace DemoMN.Application.Features.Valyutalar_Esases.Commands.DeleteValyutalar_Esas;
public class DeleteValyutalar_EsasValidator : AbstractValidator<DeleteValyutalar_EsasCommand>
{
    public DeleteValyutalar_EsasValidator()
    {
        RuleFor(x => x.Id).NotEmpty();
    }
}