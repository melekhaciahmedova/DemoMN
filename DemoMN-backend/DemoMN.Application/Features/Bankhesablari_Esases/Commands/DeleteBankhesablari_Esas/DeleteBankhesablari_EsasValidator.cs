using FluentValidation;

namespace DemoMN.Application.Features.Bankhesablari_Esases.Commands.DeleteBankhesablari_Esas;
public class DeleteBankhesablari_EsasValidator : AbstractValidator<DeleteBankhesablari_EsasCommand>
{
    public DeleteBankhesablari_EsasValidator()
    {
        RuleFor(x => x.Id).NotEmpty();
    }
}