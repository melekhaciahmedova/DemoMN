using FluentValidation;

namespace DemoMN.Application.Features.Tesnifatkodununkateqoriyasi_s.Commands.DeleteTesnifatkodununkateqoriyasi_;
public class DeleteTesnifatkodununkateqoriyasi_Validator : AbstractValidator<DeleteTesnifatkodununkateqoriyasi_Command>
{
    public DeleteTesnifatkodununkateqoriyasi_Validator()
    {
        RuleFor(x => x.Id).NotEmpty();
    }
}