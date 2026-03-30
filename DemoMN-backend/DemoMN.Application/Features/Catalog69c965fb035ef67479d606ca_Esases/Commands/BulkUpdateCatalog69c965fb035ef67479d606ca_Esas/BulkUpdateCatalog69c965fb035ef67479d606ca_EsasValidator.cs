using FluentValidation;

namespace DemoMN.Application.Features.Catalog69c965fb035ef67479d606ca_Esases.Commands.BulkUpdateCatalog69c965fb035ef67479d606ca_Esas;

public sealed class BulkUpdateCatalog69c965fb035ef67479d606ca_EsasValidator : AbstractValidator<BulkUpdateCatalog69c965fb035ef67479d606ca_EsasCommand>
{
    public BulkUpdateCatalog69c965fb035ef67479d606ca_EsasValidator()
    {
        RuleFor(x => x.Items).NotNull().NotEmpty();
        RuleForEach(x => x.Items).NotNull();
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Id).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Adi).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Kod).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.MuessisesertigelirevahidvergiSGVVodeyicisidir).NotNull());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.GelirvergisiuzrehesablamarinucotMUE1802tetbiqolunur).NotNull());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Muhasibatucotundadovrilik).NotNull());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Vergiucotundadovrilik).NotNull());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Muhasibatucotundahesablamausulu).NotNull());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Herayyenidenhesabla).NotNull());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Vergiucotundanormativusul).NotNull());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.EOFdanillikayirmafaizleri).NotNull());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Ilerzindeayirmalarinensonmebleg).NotNull());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Muessiseninemekdaslariuzredetallasdirlmaileemeyinodenisxercleri).NotNull());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Hesab538vastesileborcunqarsiliqlizacotu).NotNull());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.NumberBox).NotNull());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.NumberBox1).NotNull());
    }
}