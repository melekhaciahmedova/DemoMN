using FluentValidation;

namespace DemoMN.Application.Features.Teserrufatemeliyyatlari_Esases.Commands.UpdateTeserrufatemeliyyatlari_Esas;
public sealed class UpdateTeserrufatemeliyyatlari_EsasValidator : AbstractValidator<UpdateTeserrufatemeliyyatlari_EsasCommand>
{
    public UpdateTeserrufatemeliyyatlari_EsasValidator()
    {
        RuleFor(x => x.Id).NotEmpty();
        RuleFor(x => x.Adi).NotEmpty();
        RuleFor(x => x.Tamadi).NotEmpty();
        RuleFor(x => x.Teserrufatemeliyyatlari).NotEmpty();
        RuleFor(x => x.Istifadeet_Budcelesmede).NotNull();
        RuleFor(x => x.Istifadeet_Beynelxalqucotda).NotNull();
        RuleFor(x => x.Istifadeet_Secimucun).NotNull();
        RuleFor(x => x.Istifadeet_Senedlerreyestrinde).NotNull();
        RuleFor(x => x.Istifadeet_Girismehdudiyyetleriucun).NotNull();
        RuleFor(x => x.Tesnifatkodununkateqoriyasi_Id).NotEmpty();
        RuleFor(x => x.MelumatMenbeyiId).NotEmpty();
        RuleFor(x => x.MedaxilId).NotEmpty();
        RuleFor(x => x.MexaricId).NotEmpty();
    }
}