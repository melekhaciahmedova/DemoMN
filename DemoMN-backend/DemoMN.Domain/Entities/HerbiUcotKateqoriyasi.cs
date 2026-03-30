namespace DemoMN.Domain.Entities;
public class HerbiUcotKateqoriyasi(Guid id, string value)
{
    public Guid Id { get; set; } = id;
    public string Value { get; set; } = value;
    public ICollection<Vezifeler_Esas> Vezifeler_Esases { get; set; } = new List<Vezifeler_Esas>();
}