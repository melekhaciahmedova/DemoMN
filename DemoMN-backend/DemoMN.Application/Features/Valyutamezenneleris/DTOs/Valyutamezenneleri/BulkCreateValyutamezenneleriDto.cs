using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Valyutamezenneleris.DTOs.Valyutamezenneleri
{
    public class BulkCreateValyutamezenneleriDto
    {
        public DateOnly Mezennenintarixi { get; set; }
        public string Valyuta { get; set; }
        public decimal Mezenne { get; set; }
        public string Tambolunme { get; set; }
        public Guid Valyutalar_EsasId { get; set; }
    }
}