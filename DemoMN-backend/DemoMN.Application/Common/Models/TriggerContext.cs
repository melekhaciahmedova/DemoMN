namespace DemoMN.Application.Common.Models;

public class TriggerContext
{
    public Dictionary<string, object?> EntityData { get; set; } = new();
    public Dictionary<string, object?> Variables { get; set; } = new();
    public Dictionary<string, object?> ReturnValues { get; set; } = new();

    public TriggerContext Clone()
    {
        return new TriggerContext
        {
            EntityData = new Dictionary<string, object?>(EntityData),
            Variables = new Dictionary<string, object?>(Variables),
            ReturnValues = new Dictionary<string, object?>()
        };
    }

    public void MergeReturnValues(string? outputAlias, Dictionary<string, object?> returnValues)
    {
        foreach (var kvp in returnValues)
        {
            Variables[kvp.Key] = kvp.Value;
            if (!string.IsNullOrEmpty(outputAlias))
                Variables[$"{outputAlias}.{kvp.Key}"] = kvp.Value;
        }
    }
}