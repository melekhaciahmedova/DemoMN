using DemoMN.Domain.Common;

namespace DemoMN.Domain.Entities;
public class Senedlerintesdiqlenmesimarsrutu_ModalForm : BaseEntity
{
    public Senedlerintesdiqlenmesimarsrutu_ModalForm()
    {
    }

    public string? Kod { get; set; }
    public string? Adi { get; set; }
    public string? Ustbolme { get; set; }
    public string? Senedinnovu { get; set; }

    public Senedlerintesdiqlenmesimarsrutu_ModalForm(string? kod, string? adi, string? ustbolme, string? senedinnovu)
    {
        Kod = kod;
        Adi = adi;
        Ustbolme = ustbolme;
        Senedinnovu = senedinnovu;
    }

    public Guid? Muessise_TabelimuessiselerId { get; set; }
    public Muessise_Tabelimuessiseler? Muessise_Tabelimuessiseler { get; set; }
}