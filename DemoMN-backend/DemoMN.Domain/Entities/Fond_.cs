using DemoMN.Domain.Common;

namespace DemoMN.Domain.Entities;
public class Fond_ : BaseEntity
{
    public Fond_()
    {
    }

    public string? Kod { get; set; }
    public string? Adi { get; set; }

    public Fond_(string? kod, string? adi)
    {
        Kod = kod;
        Adi = adi;
    }
}