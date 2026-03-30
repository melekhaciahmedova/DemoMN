using DemoMN.Domain.Common;

namespace DemoMN.Domain.Entities;
public class Muessise_Umumimelumat : BaseEntity
{
    public Muessise_Umumimelumat()
    {
    }

    public string? Nomre { get; set; }
    public string? Kod { get; set; }
    public string? Basmuessise { get; set; }
    public string? TextBox { get; set; }
    public string? Fizikisexs { get; set; }
    public string? VOEN { get; set; }
    public string? Prefiks { get; set; }
    public string? XIUXOninadi { get; set; }
    public string? XNKninadi { get; set; }
    public string? Baskreditserencamcisininadi { get; set; }
    public string? Baskreditserencamcisinininzibatikodu { get; set; }
    public string? Qeydiyyattarixi { get; set; }
    public string? XNKninkodu { get; set; }
    public string? Adlari_Adi { get; set; }
    public string? Adlari_Qisaadi { get; set; }
    public string? Adlari_Tamadi { get; set; }
    public string? Adlari_Isadi { get; set; }
    public decimal? Adlari_Ardicilliq { get; set; }
    public string? Adlari_Serh { get; set; }

    public Muessise_Umumimelumat(string? nomre, string? kod, string? basmuessise, string? textBox, string? fizikisexs, string? vOEN, string? prefiks, string? xIUXOninadi, string? xNKninadi, string? baskreditserencamcisininadi, string? baskreditserencamcisinininzibatikodu, string? qeydiyyattarixi, string? xNKninkodu, string? adlari_Adi, string? adlari_Qisaadi, string? adlari_Tamadi, string? adlari_Isadi, decimal? adlari_Ardicilliq, string? adlari_Serh)
    {
        Nomre = nomre;
        Kod = kod;
        Basmuessise = basmuessise;
        TextBox = textBox;
        Fizikisexs = fizikisexs;
        VOEN = vOEN;
        Prefiks = prefiks;
        XIUXOninadi = xIUXOninadi;
        XNKninadi = xNKninadi;
        Baskreditserencamcisininadi = baskreditserencamcisininadi;
        Baskreditserencamcisinininzibatikodu = baskreditserencamcisinininzibatikodu;
        Qeydiyyattarixi = qeydiyyattarixi;
        XNKninkodu = xNKninkodu;
        Adlari_Adi = adlari_Adi;
        Adlari_Qisaadi = adlari_Qisaadi;
        Adlari_Tamadi = adlari_Tamadi;
        Adlari_Isadi = adlari_Isadi;
        Adlari_Ardicilliq = adlari_Ardicilliq;
        Adlari_Serh = adlari_Serh;
    }

    public Guid? NovId { get; set; }
    public Nov? Nov { get; set; }
    public ICollection<Muessise_Tabelimuessiseler> Muessise_Tabelimuessiselers { get; set; } = new List<Muessise_Tabelimuessiseler>();
}