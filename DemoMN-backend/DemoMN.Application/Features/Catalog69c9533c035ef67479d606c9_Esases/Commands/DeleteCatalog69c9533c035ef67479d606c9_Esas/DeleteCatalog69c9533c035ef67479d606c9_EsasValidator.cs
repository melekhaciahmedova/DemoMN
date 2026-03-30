using FluentValidation;

namespace DemoMN.Application.Features.Catalog69c9533c035ef67479d606c9_Esases.Commands.DeleteCatalog69c9533c035ef67479d606c9_Esas;
public class DeleteCatalog69c9533c035ef67479d606c9_EsasValidator : AbstractValidator<DeleteCatalog69c9533c035ef67479d606c9_EsasCommand>
{
    public DeleteCatalog69c9533c035ef67479d606c9_EsasValidator()
    {
        RuleFor(x => x.Id).NotEmpty();
    }
}