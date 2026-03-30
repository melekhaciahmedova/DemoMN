using FluentValidation;

namespace DemoMN.Application.Features.Catalog69c9533c035ef67479d606c9_Esases.Queries.PaginationCatalog69c9533c035ef67479d606c9_Esases;
public sealed class PaginationCatalog69c9533c035ef67479d606c9_EsasValidator : AbstractValidator<PaginationCatalog69c9533c035ef67479d606c9_EsasQuery>
{
    private static readonly HashSet<string> AllowedSortBy = new(StringComparer.OrdinalIgnoreCase)
    {
        "createdat",
        "id"
    };
    public PaginationCatalog69c9533c035ef67479d606c9_EsasValidator()
    {
        RuleFor(x => x.QueryParams).NotNull().WithMessage("QueryParams is required.");
        When(x => true, () =>
        {
            RuleFor(x => x.QueryParams.PageNumber).GreaterThan(0).WithMessage("PageNumber must be greater than 0.");
            RuleFor(x => x.QueryParams.PageSize).GreaterThan(0).WithMessage("PageSize must be greater than 0.").LessThanOrEqualTo(100).WithMessage("PageSize cannot be greater than 100.");
            RuleFor(x => x.QueryParams.SortBy).Must(sortBy => string.IsNullOrWhiteSpace(sortBy) || AllowedSortBy.Contains(sortBy.Trim())).WithMessage($"SortBy must be one of: {string.Join(", ", AllowedSortBy)}");
        });
    }
}