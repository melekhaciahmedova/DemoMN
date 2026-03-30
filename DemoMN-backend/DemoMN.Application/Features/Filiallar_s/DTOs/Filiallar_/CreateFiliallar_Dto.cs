using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Filiallar_s.DTOs.Filiallar_
{
    public class CreateFiliallar_Dto
    {
        public Guid Id { get; set; }
        public string? Kod { get; set; }
        public string? Ad { get; set; }
        public string? Qisaadi { get; set; }
        public decimal? Ardicilliq { get; set; }
    }
}