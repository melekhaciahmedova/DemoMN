using DemoMN.Application.Features.Catalog69c965fb035ef67479d606ca_Esases.DTOs.Catalog69c965fb035ef67479d606ca_Esas;

namespace DemoMN.Application.Features.MuhasibatUcotundaHesablamaUsulus.DTOs.MuhasibatUcotundaHesablamaUsulu;
public class MuhasibatUcotundaHesablamaUsuluDto
{
    public Guid Id { get; set; }
    public string Value { get; set; }
    public ICollection<Catalog69c965fb035ef67479d606ca_EsasDto>? Catalog69c965fb035ef67479d606ca_Esases { get; set; }
}