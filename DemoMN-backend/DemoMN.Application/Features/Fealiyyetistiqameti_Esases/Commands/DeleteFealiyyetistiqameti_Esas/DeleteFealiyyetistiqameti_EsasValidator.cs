using FluentValidation;

namespace DemoMN.Application.Features.Fealiyyetistiqameti_Esases.Commands.DeleteFealiyyetistiqameti_Esas;
public class DeleteFealiyyetistiqameti_EsasValidator : AbstractValidator<DeleteFealiyyetistiqameti_EsasCommand>
{
    public DeleteFealiyyetistiqameti_EsasValidator()
    {
        RuleFor(x => x.Id).NotEmpty();
    }
}