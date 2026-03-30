using DemoMN.Domain.Common;

namespace DemoMN.Domain.Entities;
public class Inzibatitesnifat_ : BaseEntity
{
    public Inzibatitesnifat_()
    {
    }

    public string? Kod { get; set; }
    public string? Adi { get; set; }
    public string? Tesviri { get; set; }

    public Inzibatitesnifat_(string? kod, string? adi, string? tesviri)
    {
        Kod = kod;
        Adi = adi;
        Tesviri = tesviri;
    }
}