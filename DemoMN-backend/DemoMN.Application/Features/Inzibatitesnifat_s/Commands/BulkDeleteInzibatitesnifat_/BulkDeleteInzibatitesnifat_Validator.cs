using FluentValidation;

namespace DemoMN.Application.Features.Inzibatitesnifat_s.Commands.BulkDeleteInzibatitesnifat_;

public sealed class BulkDeleteInzibatitesnifat_Validator : AbstractValidator<BulkDeleteInzibatitesnifat_Command>
{
    public BulkDeleteInzibatitesnifat_Validator()
    {
        RuleFor(x => x.Ids).NotNull().NotEmpty();
        RuleForEach(x => x.Ids)
            .NotNull()
            .WithMessage("Id cannot be null");
    }
}