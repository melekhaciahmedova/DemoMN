using DemoMN.Application.Features.Kontragentler_Umumimelumats.DTOs.Kontragentler_Umumimelumat;

namespace DemoMN.Application.Features.KontragentinNovus.DTOs.KontragentinNovu;
public class KontragentinNovuDto
{
    public Guid Id { get; set; }
    public string Value { get; set; }
    public ICollection<Kontragentler_UmumimelumatDto>? Kontragentler_Umumimelumats { get; set; }
}