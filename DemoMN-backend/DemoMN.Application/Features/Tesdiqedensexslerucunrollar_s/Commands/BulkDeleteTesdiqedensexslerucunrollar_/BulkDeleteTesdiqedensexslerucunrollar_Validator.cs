using FluentValidation;

namespace DemoMN.Application.Features.Tesdiqedensexslerucunrollar_s.Commands.BulkDeleteTesdiqedensexslerucunrollar_;

public sealed class BulkDeleteTesdiqedensexslerucunrollar_Validator : AbstractValidator<BulkDeleteTesdiqedensexslerucunrollar_Command>
{
    public BulkDeleteTesdiqedensexslerucunrollar_Validator()
    {
        RuleFor(x => x.Ids).NotNull().NotEmpty();
        RuleForEach(x => x.Ids)
            .NotNull()
            .WithMessage("Id cannot be null");
    }
}