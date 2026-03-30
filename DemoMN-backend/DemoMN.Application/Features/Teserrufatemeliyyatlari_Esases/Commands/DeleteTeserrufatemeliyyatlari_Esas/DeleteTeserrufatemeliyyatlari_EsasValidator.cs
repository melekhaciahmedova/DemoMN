using FluentValidation;

namespace DemoMN.Application.Features.Teserrufatemeliyyatlari_Esases.Commands.DeleteTeserrufatemeliyyatlari_Esas;
public class DeleteTeserrufatemeliyyatlari_EsasValidator : AbstractValidator<DeleteTeserrufatemeliyyatlari_EsasCommand>
{
    public DeleteTeserrufatemeliyyatlari_EsasValidator()
    {
        RuleFor(x => x.Id).NotEmpty();
    }
}