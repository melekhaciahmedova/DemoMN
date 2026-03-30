using FluentValidation;

namespace DemoMN.Application.Features.Catalog69c9533c035ef67479d606c9_Esases.Commands.CreateCatalog69c9533c035ef67479d606c9_Esas
{
    public sealed class CreateCatalog69c9533c035ef67479d606c9_EsasValidator : AbstractValidator<CreateCatalog69c9533c035ef67479d606c9_EsasCommand>
    {
        public CreateCatalog69c9533c035ef67479d606c9_EsasValidator()
        {
            RuleFor(x => x.TextBox).NotEmpty();
        }
    }
}