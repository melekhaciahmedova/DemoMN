using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Filiallar_s.DTOs.Filiallar_
{
    public class BulkCreateFiliallar_Dto
    {
        public string? Kod { get; set; }
        public string? Ad { get; set; }
        public string? Qisaadi { get; set; }
        public decimal? Ardicilliq { get; set; }
        public Guid? ParentId { get; set; }
    }
}