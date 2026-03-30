using DemoMN.Domain.Common;

namespace DemoMN.Domain.Entities;
public class Bolme_ : BaseEntity
{
    public Bolme_()
    {
    }

    public string? Kod { get; set; }
    public string? Bolme { get; set; }
    public bool? Registerehereketedilmesin { get; set; }
    public string? Tesviriad { get; set; }

    public Bolme_(string? kod, string? bolme, bool? registerehereketedilmesin, string? tesviriad)
    {
        Kod = kod;
        Bolme = bolme;
        Registerehereketedilmesin = registerehereketedilmesin;
        Tesviriad = tesviriad;
    }
}