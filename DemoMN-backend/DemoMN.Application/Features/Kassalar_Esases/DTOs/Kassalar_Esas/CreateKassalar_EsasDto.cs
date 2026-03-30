using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Kassalar_Esases.DTOs.Kassalar_Esas
{
    public class CreateKassalar_EsasDto
    {
        public Guid Id { get; set; }
        public string? Adi { get; set; }
        public string? Valyuta { get; set; }
        public string? Identifikasiya { get; set; }
    }
}