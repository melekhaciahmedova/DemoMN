using FluentValidation;

namespace DemoMN.Application.Features.Catalog69c9533c035ef67479d606c9_Esases.Commands.BulkDeleteCatalog69c9533c035ef67479d606c9_Esas;

public sealed class BulkDeleteCatalog69c9533c035ef67479d606c9_EsasValidator : AbstractValidator<BulkDeleteCatalog69c9533c035ef67479d606c9_EsasCommand>
{
    public BulkDeleteCatalog69c9533c035ef67479d606c9_EsasValidator()
    {
        RuleFor(x => x.Ids).NotNull().NotEmpty();
        RuleForEach(x => x.Ids)
            .NotNull()
            .WithMessage("Id cannot be null");
    }
}