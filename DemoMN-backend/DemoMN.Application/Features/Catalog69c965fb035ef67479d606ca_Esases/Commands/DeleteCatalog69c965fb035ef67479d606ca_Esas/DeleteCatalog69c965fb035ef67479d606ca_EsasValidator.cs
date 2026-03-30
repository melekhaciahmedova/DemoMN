using FluentValidation;

namespace DemoMN.Application.Features.Catalog69c965fb035ef67479d606ca_Esases.Commands.DeleteCatalog69c965fb035ef67479d606ca_Esas;
public class DeleteCatalog69c965fb035ef67479d606ca_EsasValidator : AbstractValidator<DeleteCatalog69c965fb035ef67479d606ca_EsasCommand>
{
    public DeleteCatalog69c965fb035ef67479d606ca_EsasValidator()
    {
        RuleFor(x => x.Id).NotEmpty();
    }
}