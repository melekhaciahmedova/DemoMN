using DemoMN.Application.Features.Valyutalar_Esases.DTOs.Valyutalar_Esas;
using DemoMN.Application.Features.Kontragentler_Umumimelumats.DTOs.Kontragentler_Umumimelumat;

namespace DemoMN.Application.Features.Cinses.DTOs.Cins;
public class CinsDto
{
    public Guid Id { get; set; }
    public string Value { get; set; }
    public ICollection<Valyutalar_EsasDto>? Valyutalar_Esases { get; set; }
    public ICollection<Kontragentler_UmumimelumatDto>? Kontragentler_Umumimelumats { get; set; }
}