using FluentValidation;

namespace DemoMN.Application.Features.Tesdiqedensexslerucunrollar_s.Commands.CreateTesdiqedensexslerucunrollar_
{
    public sealed class CreateTesdiqedensexslerucunrollar_Validator : AbstractValidator<CreateTesdiqedensexslerucunrollar_Command>
    {
        public CreateTesdiqedensexslerucunrollar_Validator()
        {
            RuleFor(x => x.Kod).NotEmpty();
            RuleFor(x => x.Capucun).NotEmpty();
            RuleFor(x => x.Yonlendirmeyeicazeverilir).NotNull();
            RuleFor(x => x.MesuliyyetRoluId).NotEmpty();
        }
    }
}