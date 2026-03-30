using FluentValidation;

namespace DemoMN.Application.Features.Valyutamezenneleris.Commands.CreateValyutamezenneleri
{
    public sealed class CreateValyutamezenneleriValidator : AbstractValidator<CreateValyutamezenneleriCommand>
    {
        public CreateValyutamezenneleriValidator()
        {
            RuleFor(x => x.Mezennenintarixi).NotNull();
            RuleFor(x => x.Valyuta).NotEmpty();
            RuleFor(x => x.Mezenne).NotNull();
            RuleFor(x => x.Tambolunme).NotEmpty();
            RuleFor(x => x.Valyutalar_EsasId).NotEmpty();
        }
    }
}