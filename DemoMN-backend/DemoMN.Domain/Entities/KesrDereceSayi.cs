namespace DemoMN.Domain.Entities;
public class KesrDereceSayi(Guid id, string value)
{
    public Guid Id { get; set; } = id;
    public string Value { get; set; } = value;
    public ICollection<Valyutalar_Esas> Valyutalar_Esases { get; set; } = new List<Valyutalar_Esas>();
}