using FluentValidation;

namespace DemoMN.Application.Features.Vezifeler_Esases.Commands.DeleteVezifeler_Esas;
public class DeleteVezifeler_EsasValidator : AbstractValidator<DeleteVezifeler_EsasCommand>
{
    public DeleteVezifeler_EsasValidator()
    {
        RuleFor(x => x.Id).NotEmpty();
    }
}