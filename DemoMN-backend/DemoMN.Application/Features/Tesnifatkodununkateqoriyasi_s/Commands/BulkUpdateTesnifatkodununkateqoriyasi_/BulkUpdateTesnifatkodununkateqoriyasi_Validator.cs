using FluentValidation;

namespace DemoMN.Application.Features.Tesnifatkodununkateqoriyasi_s.Commands.BulkUpdateTesnifatkodununkateqoriyasi_;

public sealed class BulkUpdateTesnifatkodununkateqoriyasi_Validator : AbstractValidator<BulkUpdateTesnifatkodununkateqoriyasi_Command>
{
    public BulkUpdateTesnifatkodununkateqoriyasi_Validator()
    {
        RuleFor(x => x.Items).NotNull().NotEmpty();
        RuleForEach(x => x.Items).NotNull();
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Id).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Kod).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Adi).NotEmpty());
    }
}