namespace DemoMN.Domain.Entities;
public class MelumatMenbeyi(Guid id, string value)
{
    public Guid Id { get; set; } = id;
    public string Value { get; set; } = value;
    public ICollection<Teserrufatemeliyyatlari_Esas> Teserrufatemeliyyatlari_Esases { get; set; } = new List<Teserrufatemeliyyatlari_Esas>();
}