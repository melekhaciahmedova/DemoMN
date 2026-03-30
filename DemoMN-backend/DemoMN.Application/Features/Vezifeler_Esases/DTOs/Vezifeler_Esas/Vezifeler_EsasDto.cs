using DemoMN.Domain.Entities;
using DemoMN.Application.Features.ImzahuququolanSexsler_Esases.DTOs.ImzahuququolanSexsler_Esas;

namespace DemoMN.Application.Features.Vezifeler_Esases.DTOs.Vezifeler_Esas
{
    public class Vezifeler_EsasDto
    {
        public Guid Id { get; set; }
        public string? Adi { get; set; }
        public string? Qisaadi { get; set; }
        public decimal? Ardicilliq { get; set; }
        public bool? Vezifestatcedvelinedaxiledilib { get; set; }
        public bool? Vezifestatcedvelindencixarilibvebutarixdenistifadeedilmir { get; set; }
        public DateOnly? Tarix { get; set; }
        public DateOnly? Tarix_ { get; set; }
        public bool? Zereregoreelavehaqq_Zereregoreelavehaqqodenilir { get; set; }
        public decimal? Zereregoreelavehaqq_Emsal { get; set; }
        public Guid HerbiUcotKateqoriyasiId { get; set; }
        public ICollection<ImzahuququolanSexsler_EsasDto>? ImzahuququolanSexsler_Esases { get; set; }
    }
}