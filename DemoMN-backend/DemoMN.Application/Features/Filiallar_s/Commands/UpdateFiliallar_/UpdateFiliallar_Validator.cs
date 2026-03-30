using FluentValidation;

namespace DemoMN.Application.Features.Filiallar_s.Commands.UpdateFiliallar_;
public sealed class UpdateFiliallar_Validator : AbstractValidator<UpdateFiliallar_Command>
{
    public UpdateFiliallar_Validator()
    {
        RuleFor(x => x.Id).NotEmpty();
        RuleFor(x => x.Kod).NotEmpty();
        RuleFor(x => x.Ad).NotEmpty();
        RuleFor(x => x.Qisaadi).NotEmpty();
        RuleFor(x => x.Ardicilliq).NotNull();
        RuleFor(x => x.ParentId).NotEqual(System.Guid.Empty).When(x => x.ParentId != null);
    }
}