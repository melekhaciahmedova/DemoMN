using DemoMN.Domain.Common;

namespace DemoMN.Domain.Entities;
public class Tesnifatkodununkateqoriyasi_ : BaseEntity
{
    public Tesnifatkodununkateqoriyasi_()
    {
    }

    public string? Kod { get; set; }
    public string? Adi { get; set; }

    public Tesnifatkodununkateqoriyasi_(string? kod, string? adi)
    {
        Kod = kod;
        Adi = adi;
    }

    public ICollection<Teserrufatemeliyyatlari_Esas> Teserrufatemeliyyatlari_Esases { get; set; } = new List<Teserrufatemeliyyatlari_Esas>();
}