namespace DemoMN.Domain.Entities;
public class KontragentinNovu(Guid id, string value)
{
    public Guid Id { get; set; } = id;
    public string Value { get; set; } = value;
    public ICollection<Kontragentler_Umumimelumat> Kontragentler_Umumimelumats { get; set; } = new List<Kontragentler_Umumimelumat>();
}