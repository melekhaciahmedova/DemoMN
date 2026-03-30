using FluentValidation;

namespace DemoMN.Application.Features.Catalog69c9533c035ef67479d606c9_Esases.Commands.BulkUpdateCatalog69c9533c035ef67479d606c9_Esas;

public sealed class BulkUpdateCatalog69c9533c035ef67479d606c9_EsasValidator : AbstractValidator<BulkUpdateCatalog69c9533c035ef67479d606c9_EsasCommand>
{
    public BulkUpdateCatalog69c9533c035ef67479d606c9_EsasValidator()
    {
        RuleFor(x => x.Items).NotNull().NotEmpty();
        RuleForEach(x => x.Items).NotNull();
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Id).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.TextBox).NotEmpty());
    }
}