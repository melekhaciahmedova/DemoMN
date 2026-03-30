using DemoMN.Domain.Common;

namespace DemoMN.Domain.Entities;
public class Fealiyyetistiqameti_Esas : BaseEntity
{
    public Fealiyyetistiqameti_Esas()
    {
    }

    public string? TextBox { get; set; }

    public Fealiyyetistiqameti_Esas(string? textBox)
    {
        TextBox = textBox;
    }
}