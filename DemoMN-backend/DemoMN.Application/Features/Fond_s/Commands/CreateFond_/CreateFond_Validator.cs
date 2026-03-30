using FluentValidation;

namespace DemoMN.Application.Features.Fond_s.Commands.CreateFond_
{
    public sealed class CreateFond_Validator : AbstractValidator<CreateFond_Command>
    {
        public CreateFond_Validator()
        {
            RuleFor(x => x.Kod).NotEmpty();
            RuleFor(x => x.Adi).NotEmpty();
        }
    }
}