using FluentValidation;

namespace DemoMN.Application.Features.Bankhesablari_Esases.Commands.BulkUpdateBankhesablari_Esas;

public sealed class BulkUpdateBankhesablari_EsasValidator : AbstractValidator<BulkUpdateBankhesablari_EsasCommand>
{
    public BulkUpdateBankhesablari_EsasValidator()
    {
        RuleFor(x => x.Items).NotNull().NotEmpty();
        RuleForEach(x => x.Items).NotNull();
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Id).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Adi).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Hesabinnomresi).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Xezinehesabkodu).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.IsOlkeDaxilinde).NotNull());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Esashesab).NotNull());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Muxbirlesmedenezerealma).NotNull());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Odemeuzreerizelerolmadanpulvesaitlerininsilinmesineicazever).NotNull());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Hesabbaglidir).NotNull());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Odenisinicramuddetigun).NotNull());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Esas_Bankrekvizitlerinideyis).NotNull());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Esas_BEK).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Esas_SWIFTBIC).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Esas_Adi).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Esas_Muxbirhesab).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Esas_Seher).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Null_Odemelerdigerbankdaacilmismuxbirhesablarvasitesileaparilir).NotNull());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Null_Bankrekvizitlerinideyis).NotNull());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Null_BEK).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Null_SWIFTBIC).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Null_Muxbirhesab).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Null_Adi).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Null_Seher).NotEmpty());
    }
}