using FluentValidation;

namespace DemoMN.Application.Features.Tesnifatkodununkateqoriyasi_s.Commands.BulkDeleteTesnifatkodununkateqoriyasi_;

public sealed class BulkDeleteTesnifatkodununkateqoriyasi_Validator : AbstractValidator<BulkDeleteTesnifatkodununkateqoriyasi_Command>
{
    public BulkDeleteTesnifatkodununkateqoriyasi_Validator()
    {
        RuleFor(x => x.Ids).NotNull().NotEmpty();
        RuleForEach(x => x.Ids)
            .NotNull()
            .WithMessage("Id cannot be null");
    }
}