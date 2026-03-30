namespace DemoMN.Domain.Entities;
public class Nov(Guid id, string value)
{
    public Guid Id { get; set; } = id;
    public string Value { get; set; } = value;
    public ICollection<Muessise_Umumimelumat> Muessise_Umumimelumats { get; set; } = new List<Muessise_Umumimelumat>();
}