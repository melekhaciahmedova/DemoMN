using FluentValidation;

namespace DemoMN.Application.Features.Fealiyyetistiqameti_Esases.Commands.BulkUpdateFealiyyetistiqameti_Esas;

public sealed class BulkUpdateFealiyyetistiqameti_EsasValidator : AbstractValidator<BulkUpdateFealiyyetistiqameti_EsasCommand>
{
    public BulkUpdateFealiyyetistiqameti_EsasValidator()
    {
        RuleFor(x => x.Items).NotNull().NotEmpty();
        RuleForEach(x => x.Items).NotNull();
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.Id).NotEmpty());
        RuleForEach(x => x.Items).ChildRules(item => item.RuleFor(z => z.TextBox).NotEmpty());
    }
}