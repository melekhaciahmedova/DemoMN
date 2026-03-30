using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Kassalar_Esases.DTOs.Kassalar_Esas
{
    public class UpdateKassalar_EsasDto
    {
        public Guid Id { get; set; }
        public string? Adi { get; set; }
        public string? Valyuta { get; set; }
        public string? Identifikasiya { get; set; }
        public Guid Muessise_TabelimuessiselerId { get; set; }
        public Guid Catalog69c9533c035ef67479d606c9_EsasId { get; set; }
    }
}