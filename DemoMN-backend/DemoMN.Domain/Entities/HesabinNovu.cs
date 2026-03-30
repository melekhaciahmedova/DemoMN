namespace DemoMN.Domain.Entities;
public class HesabinNovu(Guid id, string value)
{
    public Guid Id { get; set; } = id;
    public string Value { get; set; } = value;
    public ICollection<Bankhesablari_Esas> Bankhesablari_Esases { get; set; } = new List<Bankhesablari_Esas>();
}