using FluentValidation;

namespace DemoMN.Application.Features.Fealiyyetistiqameti_Esases.Commands.UpdateFealiyyetistiqameti_Esas;
public sealed class UpdateFealiyyetistiqameti_EsasValidator : AbstractValidator<UpdateFealiyyetistiqameti_EsasCommand>
{
    public UpdateFealiyyetistiqameti_EsasValidator()
    {
        RuleFor(x => x.Id).NotEmpty();
        RuleFor(x => x.TextBox).NotEmpty();
    }
}