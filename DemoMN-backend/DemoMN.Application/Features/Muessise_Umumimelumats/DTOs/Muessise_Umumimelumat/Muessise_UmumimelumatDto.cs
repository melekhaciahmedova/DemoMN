using DemoMN.Domain.Entities;
using DemoMN.Application.Features.Muessise_Tabelimuessiselers.DTOs.Muessise_Tabelimuessiseler;

namespace DemoMN.Application.Features.Muessise_Umumimelumats.DTOs.Muessise_Umumimelumat
{
    public class Muessise_UmumimelumatDto
    {
        public Guid Id { get; set; }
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
        public Guid NovId { get; set; }
        public ICollection<Muessise_TabelimuessiselerDto>? Muessise_Tabelimuessiselers { get; set; }
    }
}