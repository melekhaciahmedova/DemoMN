using FluentValidation;

namespace DemoMN.Application.Features.Inzibatitesnifat_s.Commands.UpdateInzibatitesnifat_;
public sealed class UpdateInzibatitesnifat_Validator : AbstractValidator<UpdateInzibatitesnifat_Command>
{
    public UpdateInzibatitesnifat_Validator()
    {
        RuleFor(x => x.Id).NotEmpty();
        RuleFor(x => x.Kod).NotEmpty();
        RuleFor(x => x.Adi).NotEmpty();
        RuleFor(x => x.Tesviri).NotEmpty();
    }
}