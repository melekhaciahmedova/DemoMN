using FluentValidation;

namespace DemoMN.Application.Features.Fealiyyetistiqameti_Esases.Commands.BulkDeleteFealiyyetistiqameti_Esas;

public sealed class BulkDeleteFealiyyetistiqameti_EsasValidator : AbstractValidator<BulkDeleteFealiyyetistiqameti_EsasCommand>
{
    public BulkDeleteFealiyyetistiqameti_EsasValidator()
    {
        RuleFor(x => x.Ids).NotNull().NotEmpty();
        RuleForEach(x => x.Ids)
            .NotNull()
            .WithMessage("Id cannot be null");
    }
}