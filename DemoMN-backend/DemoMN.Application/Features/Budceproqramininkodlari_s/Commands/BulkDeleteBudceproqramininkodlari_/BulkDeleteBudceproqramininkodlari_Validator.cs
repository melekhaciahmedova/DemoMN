using FluentValidation;

namespace DemoMN.Application.Features.Budceproqramininkodlari_s.Commands.BulkDeleteBudceproqramininkodlari_;

public sealed class BulkDeleteBudceproqramininkodlari_Validator : AbstractValidator<BulkDeleteBudceproqramininkodlari_Command>
{
    public BulkDeleteBudceproqramininkodlari_Validator()
    {
        RuleFor(x => x.Ids).NotNull().NotEmpty();
        RuleForEach(x => x.Ids)
            .NotNull()
            .WithMessage("Id cannot be null");
    }
}