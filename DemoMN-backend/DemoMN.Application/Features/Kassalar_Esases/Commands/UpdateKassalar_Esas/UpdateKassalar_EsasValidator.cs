using FluentValidation;

namespace DemoMN.Application.Features.Kassalar_Esases.Commands.UpdateKassalar_Esas;
public sealed class UpdateKassalar_EsasValidator : AbstractValidator<UpdateKassalar_EsasCommand>
{
    public UpdateKassalar_EsasValidator()
    {
        RuleFor(x => x.Id).NotEmpty();
        RuleFor(x => x.Adi).NotEmpty();
        RuleFor(x => x.Valyuta).NotEmpty();
        RuleFor(x => x.Identifikasiya).NotEmpty();
        RuleFor(x => x.Muessise_TabelimuessiselerId).NotEmpty();
        RuleFor(x => x.Catalog69c9533c035ef67479d606c9_EsasId).NotEmpty();
    }
}