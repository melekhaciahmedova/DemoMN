using FluentValidation;

namespace DemoMN.Application.Features.Bankhesablari_Esases.Commands.CreateBankhesablari_Esas
{
    public sealed class CreateBankhesablari_EsasValidator : AbstractValidator<CreateBankhesablari_EsasCommand>
    {
        public CreateBankhesablari_EsasValidator()
        {
            RuleFor(x => x.Adi).NotEmpty();
            RuleFor(x => x.Hesabinnomresi).NotEmpty();
            RuleFor(x => x.Xezinehesabkodu).NotEmpty();
            RuleFor(x => x.IsOlkeDaxilinde).NotNull();
            RuleFor(x => x.Esashesab).NotNull();
            RuleFor(x => x.Muxbirlesmedenezerealma).NotNull();
            RuleFor(x => x.Odemeuzreerizelerolmadanpulvesaitlerininsilinmesineicazever).NotNull();
            RuleFor(x => x.Hesabbaglidir).NotNull();
            RuleFor(x => x.Odenisinicramuddetigun).NotNull();
            RuleFor(x => x.Esas_Bankrekvizitlerinideyis).NotNull();
            RuleFor(x => x.Esas_BEK).NotEmpty();
            RuleFor(x => x.Esas_SWIFTBIC).NotEmpty();
            RuleFor(x => x.Esas_Adi).NotEmpty();
            RuleFor(x => x.Esas_Muxbirhesab).NotEmpty();
            RuleFor(x => x.Esas_Seher).NotEmpty();
            RuleFor(x => x.Null_Odemelerdigerbankdaacilmismuxbirhesablarvasitesileaparilir).NotNull();
            RuleFor(x => x.Null_Bankrekvizitlerinideyis).NotNull();
            RuleFor(x => x.Null_BEK).NotEmpty();
            RuleFor(x => x.Null_SWIFTBIC).NotEmpty();
            RuleFor(x => x.Null_Muxbirhesab).NotEmpty();
            RuleFor(x => x.Null_Adi).NotEmpty();
            RuleFor(x => x.Null_Seher).NotEmpty();
            RuleFor(x => x.Muessise_TabelimuessiselerId).NotEmpty();
            RuleFor(x => x.HesabinNovuId).NotEmpty();
            RuleFor(x => x.ValyutamezenneleriId).NotEmpty();
        }
    }
}