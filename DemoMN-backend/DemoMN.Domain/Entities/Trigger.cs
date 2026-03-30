using DemoMN.Domain.Common;

namespace DemoMN.Domain.Entities;

public class Trigger : BaseEntity
{
    public Trigger() { }

    public string Name { get; set; } = string.Empty;
    public string EntityName { get; set; } = string.Empty;
    public string EventType { get; set; } = string.Empty;
    public string ActionQuery { get; set; } = string.Empty;
    public bool IsActive { get; set; } = true;
    public int ExecutionOrder { get; set; } = 0;

    public Trigger(string name, string entityName, string eventType, string actionQuery)
    {
        Name = name;
        EntityName = entityName;
        EventType = eventType;
        ActionQuery = actionQuery;
    }
}