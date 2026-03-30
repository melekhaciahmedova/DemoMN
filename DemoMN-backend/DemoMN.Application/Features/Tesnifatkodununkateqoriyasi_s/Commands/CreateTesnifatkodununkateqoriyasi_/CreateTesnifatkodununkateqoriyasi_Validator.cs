using FluentValidation;

namespace DemoMN.Application.Features.Tesnifatkodununkateqoriyasi_s.Commands.CreateTesnifatkodununkateqoriyasi_
{
    public sealed class CreateTesnifatkodununkateqoriyasi_Validator : AbstractValidator<CreateTesnifatkodununkateqoriyasi_Command>
    {
        public CreateTesnifatkodununkateqoriyasi_Validator()
        {
            RuleFor(x => x.Kod).NotEmpty();
            RuleFor(x => x.Adi).NotEmpty();
        }
    }
}