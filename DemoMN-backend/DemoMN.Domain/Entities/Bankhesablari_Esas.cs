using DemoMN.Domain.Common;

namespace DemoMN.Domain.Entities;
public class Bankhesablari_Esas : BaseEntity
{
    public Bankhesablari_Esas()
    {
    }

    public string? Adi { get; set; }
    public string? Hesabinnomresi { get; set; }
    public string? Xezinehesabkodu { get; set; }
    public IsOlkeDaxilinde? IsOlkeDaxilinde { get; set; }
    public bool? Esashesab { get; set; }
    public bool? Muxbirlesmedenezerealma { get; set; }
    public bool? Odemeuzreerizelerolmadanpulvesaitlerininsilinmesineicazever { get; set; }
    public bool? Hesabbaglidir { get; set; }
    public decimal? Odenisinicramuddetigun { get; set; }
    public bool? Esas_Bankrekvizitlerinideyis { get; set; }
    public string? Esas_BEK { get; set; }
    public string? Esas_SWIFTBIC { get; set; }
    public string? Esas_Adi { get; set; }
    public string? Esas_Muxbirhesab { get; set; }
    public string? Esas_Seher { get; set; }
    public bool? Null_Odemelerdigerbankdaacilmismuxbirhesablarvasitesileaparilir { get; set; }
    public bool? Null_Bankrekvizitlerinideyis { get; set; }
    public string? Null_BEK { get; set; }
    public string? Null_SWIFTBIC { get; set; }
    public string? Null_Muxbirhesab { get; set; }
    public string? Null_Adi { get; set; }
    public string? Null_Seher { get; set; }

    public Bankhesablari_Esas(string? adi, string? hesabinnomresi, string? xezinehesabkodu, IsOlkeDaxilinde? isOlkeDaxilinde, bool? esashesab, bool? muxbirlesmedenezerealma, bool? odemeuzreerizelerolmadanpulvesaitlerininsilinmesineicazever, bool? hesabbaglidir, decimal? odenisinicramuddetigun, bool? esas_Bankrekvizitlerinideyis, string? esas_BEK, string? esas_SWIFTBIC, string? esas_Adi, string? esas_Muxbirhesab, string? esas_Seher, bool? null_Odemelerdigerbankdaacilmismuxbirhesablarvasitesileaparilir, bool? null_Bankrekvizitlerinideyis, string? null_BEK, string? null_SWIFTBIC, string? null_Muxbirhesab, string? null_Adi, string? null_Seher)
    {
        Adi = adi;
        Hesabinnomresi = hesabinnomresi;
        Xezinehesabkodu = xezinehesabkodu;
        IsOlkeDaxilinde = isOlkeDaxilinde;
        Esashesab = esashesab;
        Muxbirlesmedenezerealma = muxbirlesmedenezerealma;
        Odemeuzreerizelerolmadanpulvesaitlerininsilinmesineicazever = odemeuzreerizelerolmadanpulvesaitlerininsilinmesineicazever;
        Hesabbaglidir = hesabbaglidir;
        Odenisinicramuddetigun = odenisinicramuddetigun;
        Esas_Bankrekvizitlerinideyis = esas_Bankrekvizitlerinideyis;
        Esas_BEK = esas_BEK;
        Esas_SWIFTBIC = esas_SWIFTBIC;
        Esas_Adi = esas_Adi;
        Esas_Muxbirhesab = esas_Muxbirhesab;
        Esas_Seher = esas_Seher;
        Null_Odemelerdigerbankdaacilmismuxbirhesablarvasitesileaparilir = null_Odemelerdigerbankdaacilmismuxbirhesablarvasitesileaparilir;
        Null_Bankrekvizitlerinideyis = null_Bankrekvizitlerinideyis;
        Null_BEK = null_BEK;
        Null_SWIFTBIC = null_SWIFTBIC;
        Null_Muxbirhesab = null_Muxbirhesab;
        Null_Adi = null_Adi;
        Null_Seher = null_Seher;
    }

    public Guid? Muessise_TabelimuessiselerId { get; set; }
    public Muessise_Tabelimuessiseler? Muessise_Tabelimuessiseler { get; set; }
    public Guid? HesabinNovuId { get; set; }
    public HesabinNovu? HesabinNovu { get; set; }
    public Guid? ValyutamezenneleriId { get; set; }
    public Valyutamezenneleri? Valyutamezenneleri { get; set; }
}