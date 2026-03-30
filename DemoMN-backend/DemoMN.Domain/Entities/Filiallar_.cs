using DemoMN.Domain.Common;

namespace DemoMN.Domain.Entities;
public class Filiallar_ : BaseEntity
{
    public Filiallar_()
    {
    }

    public string? Kod { get; set; }
    public string? Ad { get; set; }
    public string? Qisaadi { get; set; }
    public decimal? Ardicilliq { get; set; }

    public Filiallar_(string? kod, string? ad, string? qisaadi, decimal? ardicilliq)
    {
        Kod = kod;
        Ad = ad;
        Qisaadi = qisaadi;
        Ardicilliq = ardicilliq;
    }

    public Guid? ParentId { get; set; }
    public Filiallar_? Parent { get; set; }
    public ICollection<Filiallar_> Children { get; set; } = new List<Filiallar_>();
}