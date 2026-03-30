using DemoMN.Domain.Common;

namespace DemoMN.Domain.Entities;
public class Funksionaltesnifatmaddesi_ : BaseEntity
{
    public Funksionaltesnifatmaddesi_()
    {
    }

    public string? Madde { get; set; }
    public string? Budceseviyyesininkodu { get; set; }
    public decimal? ArdicilliqCapformaucun { get; set; }
    public string? Tesviri { get; set; }
    public string? Ustbolme { get; set; }

    public Funksionaltesnifatmaddesi_(string? madde, string? budceseviyyesininkodu, decimal? ardicilliqCapformaucun, string? tesviri, string? ustbolme)
    {
        Madde = madde;
        Budceseviyyesininkodu = budceseviyyesininkodu;
        ArdicilliqCapformaucun = ardicilliqCapformaucun;
        Tesviri = tesviri;
        Ustbolme = ustbolme;
    }
}