using DemoMN.Domain.Entities;
using DemoMN.Application.Features.Bankhesablari_Esases.DTOs.Bankhesablari_Esas;

namespace DemoMN.Application.Features.Valyutamezenneleris.DTOs.Valyutamezenneleri
{
    public class ValyutamezenneleriDto
    {
        public Guid Id { get; set; }
        public DateOnly Mezennenintarixi { get; set; }
        public string Valyuta { get; set; }
        public decimal Mezenne { get; set; }
        public string Tambolunme { get; set; }
        public Guid Valyutalar_EsasId { get; set; }
        public ICollection<Bankhesablari_EsasDto>? Bankhesablari_Esases { get; set; }
    }
}