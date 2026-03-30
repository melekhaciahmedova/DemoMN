using FluentValidation;

namespace DemoMN.Application.Features.Fealiyyetistiqameti_Esases.Commands.BulkCreateFealiyyetistiqameti_Esas;

public sealed class BulkCreateFealiyyetistiqameti_EsasValidator : AbstractValidator<BulkCreateFealiyyetistiqameti_EsasCommand>
{
    public BulkCreateFealiyyetistiqameti_EsasValidator()
    {
        RuleFor(x => x.Items).NotNull().NotEmpty();
        RuleForEach(x => x.Items).NotNull();
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.TextBox).NotEmpty());
    }
}