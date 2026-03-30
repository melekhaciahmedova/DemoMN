
namespace DemoMN.Domain.Entities;
public class BolusdurmeBazasi(Guid id, string value)
{
    public Guid Id { get; set; } = id;
    public string Value { get; set; } = value;
}