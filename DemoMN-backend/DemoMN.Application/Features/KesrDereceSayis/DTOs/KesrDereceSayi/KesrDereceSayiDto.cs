using DemoMN.Application.Features.Valyutalar_Esases.DTOs.Valyutalar_Esas;

namespace DemoMN.Application.Features.KesrDereceSayis.DTOs.KesrDereceSayi;
public class KesrDereceSayiDto
{
    public Guid Id { get; set; }
    public string Value { get; set; }
    public ICollection<Valyutalar_EsasDto>? Valyutalar_Esases { get; set; }
}