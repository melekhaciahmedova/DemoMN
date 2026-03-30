using FluentValidation;

namespace DemoMN.Application.Features.Funksionaltesnifatmaddesi_s.Commands.BulkDeleteFunksionaltesnifatmaddesi_;

public sealed class BulkDeleteFunksionaltesnifatmaddesi_Validator : AbstractValidator<BulkDeleteFunksionaltesnifatmaddesi_Command>
{
    public BulkDeleteFunksionaltesnifatmaddesi_Validator()
    {
        RuleFor(x => x.Ids).NotNull().NotEmpty();
        RuleForEach(x => x.Ids)
            .NotNull()
            .WithMessage("Id cannot be null");
    }
}