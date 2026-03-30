using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Bankhesablari_Esases.DTOs.Bankhesablari_Esas
{
    public class UpdateBankhesablari_EsasDto
    {
        public Guid Id { get; set; }
        public string? Adi { get; set; }
        public string? Hesabinnomresi { get; set; }
        public string? Xezinehesabkodu { get; set; }
        public IsOlkeDaxilinde? IsOlkeDaxilinde { get; set; }
        public bool? Esashesab { get; set; }
        public bool? Muxbirlesmedenezerealma { get; set; }
        public bool? Odemeuzreerizelerolmadanpulvesaitlerininsilinmesineicazever { get; set; }
        public bool? Hesabbaglidir { get; set; }
        public decimal? Odenisinicramuddetigun { get; set; }
        public bool? Esas_Bankrekvizitlerinideyis { get; set; }
        public string? Esas_BEK { get; set; }
        public string? Esas_SWIFTBIC { get; set; }
        public string? Esas_Adi { get; set; }
        public string? Esas_Muxbirhesab { get; set; }
        public string? Esas_Seher { get; set; }
        public bool? Null_Odemelerdigerbankdaacilmismuxbirhesablarvasitesileaparilir { get; set; }
        public bool? Null_Bankrekvizitlerinideyis { get; set; }
        public string? Null_BEK { get; set; }
        public string? Null_SWIFTBIC { get; set; }
        public string? Null_Muxbirhesab { get; set; }
        public string? Null_Adi { get; set; }
        public string? Null_Seher { get; set; }
        public Guid Muessise_TabelimuessiselerId { get; set; }
        public Guid HesabinNovuId { get; set; }
        public Guid ValyutamezenneleriId { get; set; }
    }
}