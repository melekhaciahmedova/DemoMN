using FluentValidation;

namespace DemoMN.Application.Features.Kassalar_Esases.Commands.CreateKassalar_Esas
{
    public sealed class CreateKassalar_EsasValidator : AbstractValidator<CreateKassalar_EsasCommand>
    {
        public CreateKassalar_EsasValidator()
        {
            RuleFor(x => x.Adi).NotEmpty();
            RuleFor(x => x.Valyuta).NotEmpty();
            RuleFor(x => x.Identifikasiya).NotEmpty();
            RuleFor(x => x.Muessise_TabelimuessiselerId).NotEmpty();
            RuleFor(x => x.Catalog69c9533c035ef67479d606c9_EsasId).NotEmpty();
        }
    }
}