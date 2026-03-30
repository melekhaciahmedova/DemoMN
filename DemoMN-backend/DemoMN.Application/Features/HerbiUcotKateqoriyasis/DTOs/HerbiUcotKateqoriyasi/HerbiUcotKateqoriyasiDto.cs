using DemoMN.Application.Features.Vezifeler_Esases.DTOs.Vezifeler_Esas;

namespace DemoMN.Application.Features.HerbiUcotKateqoriyasis.DTOs.HerbiUcotKateqoriyasi;
public class HerbiUcotKateqoriyasiDto
{
    public Guid Id { get; set; }
    public string Value { get; set; }
    public ICollection<Vezifeler_EsasDto>? Vezifeler_Esases { get; set; }
}