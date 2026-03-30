using DemoMN.Domain.Common;

namespace DemoMN.Domain.Entities;
public class Budceproqramininkodlari_ : BaseEntity
{
    public Budceproqramininkodlari_()
    {
    }

    public string? Kod { get; set; }
    public string? Adi { get; set; }

    public Budceproqramininkodlari_(string? kod, string? adi)
    {
        Kod = kod;
        Adi = adi;
    }
}