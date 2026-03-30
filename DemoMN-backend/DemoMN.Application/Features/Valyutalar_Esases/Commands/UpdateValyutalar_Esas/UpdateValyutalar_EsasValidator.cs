using FluentValidation;

namespace DemoMN.Application.Features.Valyutalar_Esases.Commands.UpdateValyutalar_Esas;
public sealed class UpdateValyutalar_EsasValidator : AbstractValidator<UpdateValyutalar_EsasCommand>
{
    public UpdateValyutalar_EsasValidator()
    {
        RuleFor(x => x.Id).NotEmpty();
        RuleFor(x => x.Valyutaninadi).NotEmpty();
        RuleFor(x => x.Reqemsalkod).NotEmpty();
        RuleFor(x => x.Simvolkodu).NotEmpty();
        RuleFor(x => x.Eliledaxiledilir).NotNull();
        RuleFor(x => x.Internetdenyuklenir).NotNull();
        RuleFor(x => x.Basqavalyutaninmezennesiilebaglidir).NotNull();
        RuleFor(x => x.Dusturuzrehesablanir).NotNull();
        RuleFor(x => x.Elaveedilmismebleg).NotNull();
        RuleFor(x => x.Bir).NotEmpty();
        RuleFor(x => x.Bes).NotEmpty();
        RuleFor(x => x.Iki).NotEmpty();
        RuleFor(x => x.Bir_).NotEmpty();
        RuleFor(x => x.Iki_).NotEmpty();
        RuleFor(x => x.Bes_).NotEmpty();
        RuleFor(x => x.TextBox).NotEmpty();
        RuleFor(x => x.TextBox1).NotEmpty();
        RuleFor(x => x.Mebleginsozleyazilmamisali_Mebleg).NotNull();
        RuleFor(x => x.Mebleginsozleyazilmamisali_Mebleginyazilisi).NotEmpty();
        RuleFor(x => x.CinsId).NotEmpty();
        RuleFor(x => x.KesrDereceSayiId).NotEmpty();
    }
}