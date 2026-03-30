using FluentValidation;

namespace DemoMN.Application.Features.Fond_s.Commands.DeleteFond_;
public class DeleteFond_Validator : AbstractValidator<DeleteFond_Command>
{
    public DeleteFond_Validator()
    {
        RuleFor(x => x.Id).NotEmpty();
    }
}