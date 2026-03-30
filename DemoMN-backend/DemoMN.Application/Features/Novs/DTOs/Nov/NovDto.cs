using DemoMN.Application.Features.Muessise_Umumimelumats.DTOs.Muessise_Umumimelumat;

namespace DemoMN.Application.Features.Novs.DTOs.Nov;
public class NovDto
{
    public Guid Id { get; set; }
    public string Value { get; set; }
    public ICollection<Muessise_UmumimelumatDto>? Muessise_Umumimelumats { get; set; }
}