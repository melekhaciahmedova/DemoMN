using FluentValidation;

namespace DemoMN.Application.Features.ImzahuququolanSexsler_Esases.Commands.UpdateImzahuququolanSexsler_Esas;
public sealed class UpdateImzahuququolanSexsler_EsasValidator : AbstractValidator<UpdateImzahuququolanSexsler_EsasCommand>
{
    public UpdateImzahuququolanSexsler_EsasValidator()
    {
        RuleFor(x => x.Id).NotEmpty();
        RuleFor(x => x.Nomre).NotEmpty();
        RuleFor(x => x.Kod).NotEmpty();
        RuleFor(x => x.Mesulsexs).NotEmpty();
        RuleFor(x => x.MuessiseShexs).NotNull();
        RuleFor(x => x.Capucunvezifetesviri).NotEmpty();
        RuleFor(x => x.Isadi).NotEmpty();
        RuleFor(x => x.Statcedveliuzrevezife).NotEmpty();
        RuleFor(x => x.Etibarliliqdovru_Baslama).NotNull();
        RuleFor(x => x.Etibarliliqdovru_Bitme).NotNull();
        RuleFor(x => x.Muessise_TabelimuessiselerId).NotEmpty();
        RuleFor(x => x.Vezifeler_EsasId).NotEmpty();
    }
}