using DemoMN.Domain.Entities;
using DemoMN.Application.Features.Kassalar_Esases.DTOs.Kassalar_Esas;

namespace DemoMN.Application.Features.Catalog69c9533c035ef67479d606c9_Esases.DTOs.Catalog69c9533c035ef67479d606c9_Esas
{
    public class Catalog69c9533c035ef67479d606c9_EsasDto
    {
        public Guid Id { get; set; }
        public string? TextBox { get; set; }
        public ICollection<Kassalar_EsasDto>? Kassalar_Esases { get; set; }
    }
}