using FluentValidation;

namespace DemoMN.Application.Features.Tesnifatkodununkateqoriyasi_s.Commands.UpdateTesnifatkodununkateqoriyasi_;
public sealed class UpdateTesnifatkodununkateqoriyasi_Validator : AbstractValidator<UpdateTesnifatkodununkateqoriyasi_Command>
{
    public UpdateTesnifatkodununkateqoriyasi_Validator()
    {
        RuleFor(x => x.Id).NotEmpty();
        RuleFor(x => x.Kod).NotEmpty();
        RuleFor(x => x.Adi).NotEmpty();
    }
}