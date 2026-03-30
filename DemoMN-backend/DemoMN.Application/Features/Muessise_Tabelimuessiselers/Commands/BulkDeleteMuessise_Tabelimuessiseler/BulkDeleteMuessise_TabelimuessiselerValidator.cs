using FluentValidation;

namespace DemoMN.Application.Features.Muessise_Tabelimuessiselers.Commands.BulkDeleteMuessise_Tabelimuessiseler;

public sealed class BulkDeleteMuessise_TabelimuessiselerValidator : AbstractValidator<BulkDeleteMuessise_TabelimuessiselerCommand>
{
    public BulkDeleteMuessise_TabelimuessiselerValidator()
    {
        RuleFor(x => x.Ids).NotNull().NotEmpty();
        RuleForEach(x => x.Ids)
            .NotNull()
            .WithMessage("Id cannot be null");
    }
}