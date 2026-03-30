using FluentValidation;

namespace DemoMN.Application.Features.Filiallar_s.Commands.DeleteFiliallar_;
public class DeleteFiliallar_Validator : AbstractValidator<DeleteFiliallar_Command>
{
    public DeleteFiliallar_Validator()
    {
        RuleFor(x => x.Id).NotEmpty();
    }
}