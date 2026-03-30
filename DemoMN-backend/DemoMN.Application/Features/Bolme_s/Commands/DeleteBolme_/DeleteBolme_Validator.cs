using FluentValidation;

namespace DemoMN.Application.Features.Bolme_s.Commands.DeleteBolme_;
public class DeleteBolme_Validator : AbstractValidator<DeleteBolme_Command>
{
    public DeleteBolme_Validator()
    {
        RuleFor(x => x.Id).NotEmpty();
    }
}