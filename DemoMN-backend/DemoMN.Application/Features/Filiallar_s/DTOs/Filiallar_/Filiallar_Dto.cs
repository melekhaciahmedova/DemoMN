using DemoMN.Domain.Entities;
using System.Collections.Generic;

namespace DemoMN.Application.Features.Filiallar_s.DTOs.Filiallar_
{
    public class Filiallar_Dto
    {
        public Guid Id { get; set; }
        public string? Kod { get; set; }
        public string? Ad { get; set; }
        public string? Qisaadi { get; set; }
        public decimal? Ardicilliq { get; set; }
        public Guid? ParentId { get; set; }
        public List<Filiallar_Dto> Children { get; set; } = new();
    }
}