using DemoMN.Application.Features.Bankhesablari_Esases.DTOs.Bankhesablari_Esas;

namespace DemoMN.Application.Features.HesabinNovus.DTOs.HesabinNovu;
public class HesabinNovuDto
{
    public Guid Id { get; set; }
    public string Value { get; set; }
    public ICollection<Bankhesablari_EsasDto>? Bankhesablari_Esases { get; set; }
}