using DemoMN.Domain.Common;

namespace DemoMN.Domain.Entities;

public class TriggerPipeline : BaseEntity
{
    public string Name { get; set; } = string.Empty;
    public string EntityName { get; set; } = string.Empty;
    public string EventType { get; set; } = string.Empty;
    public string StepsJson { get; set; } = "[]";
    public bool IsActive { get; set; } = true;
}