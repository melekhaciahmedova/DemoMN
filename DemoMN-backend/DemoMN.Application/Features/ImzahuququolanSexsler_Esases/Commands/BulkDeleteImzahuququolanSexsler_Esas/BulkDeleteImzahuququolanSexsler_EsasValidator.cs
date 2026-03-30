using FluentValidation;

namespace DemoMN.Application.Features.ImzahuququolanSexsler_Esases.Commands.BulkDeleteImzahuququolanSexsler_Esas;

public sealed class BulkDeleteImzahuququolanSexsler_EsasValidator : AbstractValidator<BulkDeleteImzahuququolanSexsler_EsasCommand>
{
    public BulkDeleteImzahuququolanSexsler_EsasValidator()
    {
        RuleFor(x => x.Ids).NotNull().NotEmpty();
        RuleForEach(x => x.Ids)
            .NotNull()
            .WithMessage("Id cannot be null");
    }
}