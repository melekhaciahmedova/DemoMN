using DemoMN.Domain.Common;

namespace DemoMN.Domain.Entities;
public class Vezifeler_Esas : BaseEntity
{
    public Vezifeler_Esas()
    {
    }

    public string? Adi { get; set; }
    public string? Qisaadi { get; set; }
    public decimal? Ardicilliq { get; set; }
    public bool? Vezifestatcedvelinedaxiledilib { get; set; }
    public bool? Vezifestatcedvelindencixarilibvebutarixdenistifadeedilmir { get; set; }
    public DateOnly? Tarix { get; set; }
    public DateOnly? Tarix_ { get; set; }
    public bool? Zereregoreelavehaqq_Zereregoreelavehaqqodenilir { get; set; }
    public decimal? Zereregoreelavehaqq_Emsal { get; set; }

    public Vezifeler_Esas(string? adi, string? qisaadi, decimal? ardicilliq, bool? vezifestatcedvelinedaxiledilib, bool? vezifestatcedvelindencixarilibvebutarixdenistifadeedilmir, DateOnly? tarix, DateOnly? tarix_, bool? zereregoreelavehaqq_Zereregoreelavehaqqodenilir, decimal? zereregoreelavehaqq_Emsal)
    {
        Adi = adi;
        Qisaadi = qisaadi;
        Ardicilliq = ardicilliq;
        Vezifestatcedvelinedaxiledilib = vezifestatcedvelinedaxiledilib;
        Vezifestatcedvelindencixarilibvebutarixdenistifadeedilmir = vezifestatcedvelindencixarilibvebutarixdenistifadeedilmir;
        Tarix = tarix;
        Tarix_ = tarix_;
        Zereregoreelavehaqq_Zereregoreelavehaqqodenilir = zereregoreelavehaqq_Zereregoreelavehaqqodenilir;
        Zereregoreelavehaqq_Emsal = zereregoreelavehaqq_Emsal;
    }

    public Guid? HerbiUcotKateqoriyasiId { get; set; }
    public HerbiUcotKateqoriyasi? HerbiUcotKateqoriyasi { get; set; }
    public ICollection<ImzahuququolanSexsler_Esas> ImzahuququolanSexsler_Esases { get; set; } = new List<ImzahuququolanSexsler_Esas>();
}