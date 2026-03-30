namespace DemoMN.Domain.Entities;
public class MuhasibatUcotundaHesablamaUsulu(Guid id, string value)
{
    public Guid Id { get; set; } = id;
    public string Value { get; set; } = value;
    public ICollection<Catalog69c965fb035ef67479d606ca_Esas> Catalog69c965fb035ef67479d606ca_Esases { get; set; } = new List<Catalog69c965fb035ef67479d606ca_Esas>();
}