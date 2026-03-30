using FluentValidation;

namespace DemoMN.Application.Features.Funksionaltesnifatmaddesi_s.Commands.CreateFunksionaltesnifatmaddesi_
{
    public sealed class CreateFunksionaltesnifatmaddesi_Validator : AbstractValidator<CreateFunksionaltesnifatmaddesi_Command>
    {
        public CreateFunksionaltesnifatmaddesi_Validator()
        {
            RuleFor(x => x.Madde).NotEmpty();
            RuleFor(x => x.Budceseviyyesininkodu).NotEmpty();
            RuleFor(x => x.ArdicilliqCapformaucun).NotNull();
            RuleFor(x => x.Tesviri).NotEmpty();
            RuleFor(x => x.Ustbolme).NotEmpty();
        }
    }
}