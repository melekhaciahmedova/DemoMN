using FluentValidation;

namespace DemoMN.Application.Features.Vezifeler_Esases.Commands.UpdateVezifeler_Esas;
public sealed class UpdateVezifeler_EsasValidator : AbstractValidator<UpdateVezifeler_EsasCommand>
{
    public UpdateVezifeler_EsasValidator()
    {
        RuleFor(x => x.Id).NotEmpty();
        RuleFor(x => x.Adi).NotEmpty();
        RuleFor(x => x.Qisaadi).NotEmpty();
        RuleFor(x => x.Ardicilliq).NotNull();
        RuleFor(x => x.Vezifestatcedvelinedaxiledilib).NotNull();
        RuleFor(x => x.Vezifestatcedvelindencixarilibvebutarixdenistifadeedilmir).NotNull();
        RuleFor(x => x.Tarix).NotNull();
        RuleFor(x => x.Tarix_).NotNull();
        RuleFor(x => x.Zereregoreelavehaqq_Zereregoreelavehaqqodenilir).NotNull();
        RuleFor(x => x.Zereregoreelavehaqq_Emsal).NotNull();
        RuleFor(x => x.HerbiUcotKateqoriyasiId).NotEmpty();
    }
}