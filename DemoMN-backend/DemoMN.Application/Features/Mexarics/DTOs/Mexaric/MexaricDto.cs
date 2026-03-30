using DemoMN.Application.Features.Teserrufatemeliyyatlari_Esases.DTOs.Teserrufatemeliyyatlari_Esas;

namespace DemoMN.Application.Features.Mexarics.DTOs.Mexaric;
public class MexaricDto
{
    public Guid Id { get; set; }
    public string Value { get; set; }
    public ICollection<Teserrufatemeliyyatlari_EsasDto>? Teserrufatemeliyyatlari_Esases { get; set; }
}