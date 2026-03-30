using FluentValidation;

namespace DemoMN.Application.Features.Tesnifatkodununkateqoriyasi_s.Commands.BulkCreateTesnifatkodununkateqoriyasi_;

public sealed class BulkCreateTesnifatkodununkateqoriyasi_Validator : AbstractValidator<BulkCreateTesnifatkodununkateqoriyasi_Command>
{
    public BulkCreateTesnifatkodununkateqoriyasi_Validator()
    {
        RuleFor(x => x.Items).NotNull().NotEmpty();
        RuleForEach(x => x.Items).NotNull();
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Kod).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Adi).NotEmpty());
    }
}