using FluentValidation;

namespace DemoMN.Application.Features.Fond_s.Commands.UpdateFond_;
public sealed class UpdateFond_Validator : AbstractValidator<UpdateFond_Command>
{
    public UpdateFond_Validator()
    {
        RuleFor(x => x.Id).NotEmpty();
        RuleFor(x => x.Kod).NotEmpty();
        RuleFor(x => x.Adi).NotEmpty();
    }
}