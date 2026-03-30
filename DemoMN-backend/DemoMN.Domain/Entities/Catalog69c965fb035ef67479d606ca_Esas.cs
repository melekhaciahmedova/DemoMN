using DemoMN.Domain.Common;

namespace DemoMN.Domain.Entities;
public class Catalog69c965fb035ef67479d606ca_Esas : BaseEntity
{
    public Catalog69c965fb035ef67479d606ca_Esas()
    {
    }

    public string? Adi { get; set; }
    public string? Kod { get; set; }
    public bool? MuessisesertigelirevahidvergiSGVVodeyicisidir { get; set; }
    public bool? GelirvergisiuzrehesablamarinucotMUE1802tetbiqolunur { get; set; }
    public bool? Muhasibatucotundadovrilik { get; set; }
    public bool? Vergiucotundadovrilik { get; set; }
    public bool? Muhasibatucotundahesablamausulu { get; set; }
    public bool? Herayyenidenhesabla { get; set; }
    public bool? Vergiucotundanormativusul { get; set; }
    public bool? EOFdanillikayirmafaizleri { get; set; }
    public bool? Ilerzindeayirmalarinensonmebleg { get; set; }
    public bool? Muessiseninemekdaslariuzredetallasdirlmaileemeyinodenisxercleri { get; set; }
    public bool? Hesab538vastesileborcunqarsiliqlizacotu { get; set; }
    public decimal? NumberBox { get; set; }
    public decimal? NumberBox1 { get; set; }

    public Catalog69c965fb035ef67479d606ca_Esas(string? adi, string? kod, bool? muessisesertigelirevahidvergiSGVVodeyicisidir, bool? gelirvergisiuzrehesablamarinucotMUE1802tetbiqolunur, bool? muhasibatucotundadovrilik, bool? vergiucotundadovrilik, bool? muhasibatucotundahesablamausulu, bool? herayyenidenhesabla, bool? vergiucotundanormativusul, bool? eOFdanillikayirmafaizleri, bool? ilerzindeayirmalarinensonmebleg, bool? muessiseninemekdaslariuzredetallasdirlmaileemeyinodenisxercleri, bool? hesab538vastesileborcunqarsiliqlizacotu, decimal? numberBox, decimal? numberBox1)
    {
        Adi = adi;
        Kod = kod;
        MuessisesertigelirevahidvergiSGVVodeyicisidir = muessisesertigelirevahidvergiSGVVodeyicisidir;
        GelirvergisiuzrehesablamarinucotMUE1802tetbiqolunur = gelirvergisiuzrehesablamarinucotMUE1802tetbiqolunur;
        Muhasibatucotundadovrilik = muhasibatucotundadovrilik;
        Vergiucotundadovrilik = vergiucotundadovrilik;
        Muhasibatucotundahesablamausulu = muhasibatucotundahesablamausulu;
        Herayyenidenhesabla = herayyenidenhesabla;
        Vergiucotundanormativusul = vergiucotundanormativusul;
        EOFdanillikayirmafaizleri = eOFdanillikayirmafaizleri;
        Ilerzindeayirmalarinensonmebleg = ilerzindeayirmalarinensonmebleg;
        Muessiseninemekdaslariuzredetallasdirlmaileemeyinodenisxercleri = muessiseninemekdaslariuzredetallasdirlmaileemeyinodenisxercleri;
        Hesab538vastesileborcunqarsiliqlizacotu = hesab538vastesileborcunqarsiliqlizacotu;
        NumberBox = numberBox;
        NumberBox1 = numberBox1;
    }

    public Guid? FealiyyetNovuId { get; set; }
    public FealiyyetNovu? FealiyyetNovu { get; set; }
    public Guid? TeskilatiHuquqiFormalarId { get; set; }
    public TeskilatiHuquqiFormalar? TeskilatiHuquqiFormalar { get; set; }
    public Guid? DovrilikId { get; set; }
    public Dovrilik? Dovrilik { get; set; }
    public Guid? VegiUcotundaDovrilikId { get; set; }
    public VegiUcotundaDovrilik? VegiUcotundaDovrilik { get; set; }
    public Guid? FerqlerNovuId { get; set; }
    public FerqlerNovu? FerqlerNovu { get; set; }
    public Guid? MuhasibatUcotundaHesablamaUsuluId { get; set; }
    public MuhasibatUcotundaHesablamaUsulu? MuhasibatUcotundaHesablamaUsulu { get; set; }
}