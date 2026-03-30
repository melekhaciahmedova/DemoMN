using FluentValidation;

namespace DemoMN.Application.Features.Inzibatitesnifat_s.Commands.DeleteInzibatitesnifat_;
public class DeleteInzibatitesnifat_Validator : AbstractValidator<DeleteInzibatitesnifat_Command>
{
    public DeleteInzibatitesnifat_Validator()
    {
        RuleFor(x => x.Id).NotEmpty();
    }
}