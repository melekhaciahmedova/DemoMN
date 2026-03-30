using FluentValidation;

namespace DemoMN.Application.Features.Fealiyyetistiqameti_Esases.Commands.CreateFealiyyetistiqameti_Esas
{
    public sealed class CreateFealiyyetistiqameti_EsasValidator : AbstractValidator<CreateFealiyyetistiqameti_EsasCommand>
    {
        public CreateFealiyyetistiqameti_EsasValidator()
        {
            RuleFor(x => x.TextBox).NotEmpty();
        }
    }
}