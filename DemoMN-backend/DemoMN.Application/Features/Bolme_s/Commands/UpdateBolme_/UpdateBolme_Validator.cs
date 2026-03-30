using FluentValidation;

namespace DemoMN.Application.Features.Bolme_s.Commands.UpdateBolme_;
public sealed class UpdateBolme_Validator : AbstractValidator<UpdateBolme_Command>
{
    public UpdateBolme_Validator()
    {
        RuleFor(x => x.Id).NotEmpty();
        RuleFor(x => x.Kod).NotEmpty();
        RuleFor(x => x.Bolme).NotEmpty();
        RuleFor(x => x.Registerehereketedilmesin).NotNull();
        RuleFor(x => x.Tesviriad).NotEmpty();
    }
}