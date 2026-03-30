using DemoMN.Domain.Common;

namespace DemoMN.Domain.Entities;
public class Kassalar_Esas : BaseEntity
{
    public Kassalar_Esas()
    {
    }

    public string? Adi { get; set; }
    public string? Valyuta { get; set; }
    public string? Identifikasiya { get; set; }

    public Kassalar_Esas(string? adi, string? valyuta, string? identifikasiya)
    {
        Adi = adi;
        Valyuta = valyuta;
        Identifikasiya = identifikasiya;
    }

    public Guid? Muessise_TabelimuessiselerId { get; set; }
    public Muessise_Tabelimuessiseler? Muessise_Tabelimuessiseler { get; set; }
    public Guid? Catalog69c9533c035ef67479d606c9_EsasId { get; set; }
    public Catalog69c9533c035ef67479d606c9_Esas? Catalog69c9533c035ef67479d606c9_Esas { get; set; }
}