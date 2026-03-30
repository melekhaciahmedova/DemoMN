using FluentValidation;

namespace DemoMN.Application.Features.Inzibatitesnifat_s.Commands.CreateInzibatitesnifat_
{
    public sealed class CreateInzibatitesnifat_Validator : AbstractValidator<CreateInzibatitesnifat_Command>
    {
        public CreateInzibatitesnifat_Validator()
        {
            RuleFor(x => x.Kod).NotEmpty();
            RuleFor(x => x.Adi).NotEmpty();
            RuleFor(x => x.Tesviri).NotEmpty();
        }
    }
}