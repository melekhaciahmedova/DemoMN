using FluentValidation;

namespace DemoMN.Application.Features.Bolme_s.Commands.CreateBolme_
{
    public sealed class CreateBolme_Validator : AbstractValidator<CreateBolme_Command>
    {
        public CreateBolme_Validator()
        {
            RuleFor(x => x.Kod).NotEmpty();
            RuleFor(x => x.Bolme).NotEmpty();
            RuleFor(x => x.Registerehereketedilmesin).NotNull();
            RuleFor(x => x.Tesviriad).NotEmpty();
        }
    }
}