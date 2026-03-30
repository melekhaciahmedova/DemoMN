using FluentValidation;

namespace DemoMN.Application.Features.Budceproqramininkodlari_s.Commands.UpdateBudceproqramininkodlari_;
public sealed class UpdateBudceproqramininkodlari_Validator : AbstractValidator<UpdateBudceproqramininkodlari_Command>
{
    public UpdateBudceproqramininkodlari_Validator()
    {
        RuleFor(x => x.Id).NotEmpty();
        RuleFor(x => x.Kod).NotEmpty();
        RuleFor(x => x.Adi).NotEmpty();
    }
}