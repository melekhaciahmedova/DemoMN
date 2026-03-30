namespace DemoMN.Domain.Entities;
public class MesuliyyetRolu(Guid id, string value)
{
    public Guid Id { get; set; } = id;
    public string Value { get; set; } = value;
    public ICollection<Tesdiqedensexslerucunrollar_> Tesdiqedensexslerucunrollar_s { get; set; } = new List<Tesdiqedensexslerucunrollar_>();
}