using FluentValidation;

namespace DemoMN.Application.Features.Catalog69c965fb035ef67479d606ca_Esases.Commands.BulkDeleteCatalog69c965fb035ef67479d606ca_Esas;

public sealed class BulkDeleteCatalog69c965fb035ef67479d606ca_EsasValidator : AbstractValidator<BulkDeleteCatalog69c965fb035ef67479d606ca_EsasCommand>
{
    public BulkDeleteCatalog69c965fb035ef67479d606ca_EsasValidator()
    {
        RuleFor(x => x.Ids).NotNull().NotEmpty();
        RuleForEach(x => x.Ids)
            .NotNull()
            .WithMessage("Id cannot be null");
    }
}