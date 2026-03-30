using DemoMN.Domain.Common;

namespace DemoMN.Domain.Entities;
public class Valyutamezenneleri : BaseEntity
{
    public Valyutamezenneleri()
    {
    }

    public DateOnly Mezennenintarixi { get; set; }
    public string Valyuta { get; set; }
    public decimal Mezenne { get; set; }
    public string Tambolunme { get; set; }

    public Valyutamezenneleri(DateOnly mezennenintarixi, string valyuta, decimal mezenne, string tambolunme)
    {
        Mezennenintarixi = mezennenintarixi;
        Valyuta = valyuta;
        Mezenne = mezenne;
        Tambolunme = tambolunme;
    }

    public Guid? Valyutalar_EsasId { get; set; }
    public Valyutalar_Esas? Valyutalar_Esas { get; set; }
    public ICollection<Bankhesablari_Esas> Bankhesablari_Esases { get; set; } = new List<Bankhesablari_Esas>();
}