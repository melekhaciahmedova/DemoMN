namespace DemoMN.Application.Common.BaseGenerics;

public sealed record QueryParams(int PageNumber, int PageSize, string? SortBy, List<FilterKeyValue>? Filters, bool Desc = true);
