using DemoMN.Domain.Common;

namespace DemoMN.Domain.Entities;
public class ImzahuququolanSexsler_Esas : BaseEntity
{
    public ImzahuququolanSexsler_Esas()
    {
    }

    public string? Nomre { get; set; }
    public string? Kod { get; set; }
    public string? Mesulsexs { get; set; }
    public MuessiseShexs? MuessiseShexs { get; set; }
    public string? Capucunvezifetesviri { get; set; }
    public string? Isadi { get; set; }
    public string? Statcedveliuzrevezife { get; set; }
    public DateOnly? Etibarliliqdovru_Baslama { get; set; }
    public DateOnly? Etibarliliqdovru_Bitme { get; set; }

    public ImzahuququolanSexsler_Esas(string? nomre, string? kod, string? mesulsexs, MuessiseShexs? muessiseShexs, string? capucunvezifetesviri, string? isadi, string? statcedveliuzrevezife, DateOnly? etibarliliqdovru_Baslama, DateOnly? etibarliliqdovru_Bitme)
    {
        Nomre = nomre;
        Kod = kod;
        Mesulsexs = mesulsexs;
        MuessiseShexs = muessiseShexs;
        Capucunvezifetesviri = capucunvezifetesviri;
        Isadi = isadi;
        Statcedveliuzrevezife = statcedveliuzrevezife;
        Etibarliliqdovru_Baslama = etibarliliqdovru_Baslama;
        Etibarliliqdovru_Bitme = etibarliliqdovru_Bitme;
    }

    public Guid? Muessise_TabelimuessiselerId { get; set; }
    public Muessise_Tabelimuessiseler? Muessise_Tabelimuessiseler { get; set; }
    public Guid? Vezifeler_EsasId { get; set; }
    public Vezifeler_Esas? Vezifeler_Esas { get; set; }
}