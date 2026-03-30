using FluentValidation;

namespace DemoMN.Application.Features.Tesdiqedensexslerucunrollar_s.Commands.UpdateTesdiqedensexslerucunrollar_;
public sealed class UpdateTesdiqedensexslerucunrollar_Validator : AbstractValidator<UpdateTesdiqedensexslerucunrollar_Command>
{
    public UpdateTesdiqedensexslerucunrollar_Validator()
    {
        RuleFor(x => x.Id).NotEmpty();
        RuleFor(x => x.Kod).NotEmpty();
        RuleFor(x => x.Capucun).NotEmpty();
        RuleFor(x => x.Yonlendirmeyeicazeverilir).NotNull();
        RuleFor(x => x.MesuliyyetRoluId).NotEmpty();
    }
}