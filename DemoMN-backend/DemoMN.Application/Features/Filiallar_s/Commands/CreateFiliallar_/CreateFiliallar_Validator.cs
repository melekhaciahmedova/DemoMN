using FluentValidation;

namespace DemoMN.Application.Features.Filiallar_s.Commands.CreateFiliallar_
{
    public sealed class CreateFiliallar_Validator : AbstractValidator<CreateFiliallar_Command>
    {
        public CreateFiliallar_Validator()
        {
            RuleFor(x => x.Kod).NotEmpty();
            RuleFor(x => x.Ad).NotEmpty();
            RuleFor(x => x.Qisaadi).NotEmpty();
            RuleFor(x => x.Ardicilliq).NotNull();
            RuleFor(x => x.ParentId).NotEqual(System.Guid.Empty).When(x => x.ParentId != null);
        }
    }
}