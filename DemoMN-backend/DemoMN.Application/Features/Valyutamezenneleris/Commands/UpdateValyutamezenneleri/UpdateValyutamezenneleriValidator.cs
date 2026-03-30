using FluentValidation;

namespace DemoMN.Application.Features.Valyutamezenneleris.Commands.UpdateValyutamezenneleri;
public sealed class UpdateValyutamezenneleriValidator : AbstractValidator<UpdateValyutamezenneleriCommand>
{
    public UpdateValyutamezenneleriValidator()
    {
        RuleFor(x => x.Id).NotEmpty();
        RuleFor(x => x.Mezennenintarixi).NotNull();
        RuleFor(x => x.Valyuta).NotEmpty();
        RuleFor(x => x.Mezenne).NotNull();
        RuleFor(x => x.Tambolunme).NotEmpty();
        RuleFor(x => x.Valyutalar_EsasId).NotEmpty();
    }
}