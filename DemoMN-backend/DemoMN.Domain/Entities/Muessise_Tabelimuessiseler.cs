using DemoMN.Domain.Common;

namespace DemoMN.Domain.Entities;
public class Muessise_Tabelimuessiseler : BaseEntity
{
    public Muessise_Tabelimuessiseler()
    {
    }

    public string Tabelimuessiselerinadi { get; set; }
    public string VOEN { get; set; }
    public string Kodu { get; set; }
    public string Ardicilliq { get; set; }
    public string Serh { get; set; }

    public Muessise_Tabelimuessiseler(string tabelimuessiselerinadi, string vOEN, string kodu, string ardicilliq, string serh)
    {
        Tabelimuessiselerinadi = tabelimuessiselerinadi;
        VOEN = vOEN;
        Kodu = kodu;
        Ardicilliq = ardicilliq;
        Serh = serh;
    }

    public ICollection<Kassalar_Esas> Kassalar_Esases { get; set; } = new List<Kassalar_Esas>();
    public Guid? Muessise_UmumimelumatId { get; set; }
    public Muessise_Umumimelumat? Muessise_Umumimelumat { get; set; }
    public ICollection<Senedlerintesdiqlenmesimarsrutu_ModalForm> Senedlerintesdiqlenmesimarsrutu_ModalForms { get; set; } = new List<Senedlerintesdiqlenmesimarsrutu_ModalForm>();
    public ICollection<Bankhesablari_Esas> Bankhesablari_Esases { get; set; } = new List<Bankhesablari_Esas>();
    public ICollection<ImzahuququolanSexsler_Esas> ImzahuququolanSexsler_Esases { get; set; } = new List<ImzahuququolanSexsler_Esas>();
}