using FluentValidation;

namespace DemoMN.Application.Features.Tesdiqedensexslerucunrollar_s.Commands.DeleteTesdiqedensexslerucunrollar_;
public class DeleteTesdiqedensexslerucunrollar_Validator : AbstractValidator<DeleteTesdiqedensexslerucunrollar_Command>
{
    public DeleteTesdiqedensexslerucunrollar_Validator()
    {
        RuleFor(x => x.Id).NotEmpty();
    }
}