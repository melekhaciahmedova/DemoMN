using FluentValidation;

namespace DemoMN.Application.Features.ImzahuququolanSexsler_Esases.Commands.DeleteImzahuququolanSexsler_Esas;
public class DeleteImzahuququolanSexsler_EsasValidator : AbstractValidator<DeleteImzahuququolanSexsler_EsasCommand>
{
    public DeleteImzahuququolanSexsler_EsasValidator()
    {
        RuleFor(x => x.Id).NotEmpty();
    }
}