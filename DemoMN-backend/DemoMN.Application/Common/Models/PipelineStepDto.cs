namespace DemoMN.Application.Common.Models;

public class PipelineStepDto
{
    public string? TriggerName { get; set; }
    public List<string>? TriggerNames { get; set; }
    public string Mode { get; set; } = "sequential";
    public string? OutputAlias { get; set; }
    public Dictionary<string, string>? InputVariables { get; set; }
}