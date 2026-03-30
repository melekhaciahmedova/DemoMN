using DemoMN.Domain.Common;

namespace DemoMN.Domain.Entities;
public class Catalog69c9533c035ef67479d606c9_Esas : BaseEntity
{
    public Catalog69c9533c035ef67479d606c9_Esas()
    {
    }

    public string? TextBox { get; set; }

    public Catalog69c9533c035ef67479d606c9_Esas(string? textBox)
    {
        TextBox = textBox;
    }

    public ICollection<Kassalar_Esas> Kassalar_Esases { get; set; } = new List<Kassalar_Esas>();
}