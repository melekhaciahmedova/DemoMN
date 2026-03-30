using FluentValidation;

namespace DemoMN.Application.Features.Catalog69c965fb035ef67479d606ca_Esases.Commands.CreateCatalog69c965fb035ef67479d606ca_Esas
{
    public sealed class CreateCatalog69c965fb035ef67479d606ca_EsasValidator : AbstractValidator<CreateCatalog69c965fb035ef67479d606ca_EsasCommand>
    {
        public CreateCatalog69c965fb035ef67479d606ca_EsasValidator()
        {
            RuleFor(x => x.Adi).NotEmpty();
            RuleFor(x => x.Kod).NotEmpty();
            RuleFor(x => x.MuessisesertigelirevahidvergiSGVVodeyicisidir).NotNull();
            RuleFor(x => x.GelirvergisiuzrehesablamarinucotMUE1802tetbiqolunur).NotNull();
            RuleFor(x => x.Muhasibatucotundadovrilik).NotNull();
            RuleFor(x => x.Vergiucotundadovrilik).NotNull();
            RuleFor(x => x.Muhasibatucotundahesablamausulu).NotNull();
            RuleFor(x => x.Herayyenidenhesabla).NotNull();
            RuleFor(x => x.Vergiucotundanormativusul).NotNull();
            RuleFor(x => x.EOFdanillikayirmafaizleri).NotNull();
            RuleFor(x => x.Ilerzindeayirmalarinensonmebleg).NotNull();
            RuleFor(x => x.Muessiseninemekdaslariuzredetallasdirlmaileemeyinodenisxercleri).NotNull();
            RuleFor(x => x.Hesab538vastesileborcunqarsiliqlizacotu).NotNull();
            RuleFor(x => x.NumberBox).NotNull();
            RuleFor(x => x.NumberBox1).NotNull();
            RuleFor(x => x.FealiyyetNovuId).NotEmpty();
            RuleFor(x => x.TeskilatiHuquqiFormalarId).NotEmpty();
            RuleFor(x => x.DovrilikId).NotEmpty();
            RuleFor(x => x.VegiUcotundaDovrilikId).NotEmpty();
            RuleFor(x => x.FerqlerNovuId).NotEmpty();
            RuleFor(x => x.MuhasibatUcotundaHesablamaUsuluId).NotEmpty();
        }
    }
}