using FluentValidation;

namespace DemoMN.Application.Features.Catalog69c9533c035ef67479d606c9_Esases.Commands.UpdateCatalog69c9533c035ef67479d606c9_Esas;
public sealed class UpdateCatalog69c9533c035ef67479d606c9_EsasValidator : AbstractValidator<UpdateCatalog69c9533c035ef67479d606c9_EsasCommand>
{
    public UpdateCatalog69c9533c035ef67479d606c9_EsasValidator()
    {
        RuleFor(x => x.Id).NotEmpty();
        RuleFor(x => x.TextBox).NotEmpty();
    }
}