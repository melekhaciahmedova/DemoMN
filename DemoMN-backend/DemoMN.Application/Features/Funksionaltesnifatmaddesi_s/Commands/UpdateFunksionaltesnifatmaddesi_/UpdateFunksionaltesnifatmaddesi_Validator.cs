using FluentValidation;

namespace DemoMN.Application.Features.Funksionaltesnifatmaddesi_s.Commands.UpdateFunksionaltesnifatmaddesi_;
public sealed class UpdateFunksionaltesnifatmaddesi_Validator : AbstractValidator<UpdateFunksionaltesnifatmaddesi_Command>
{
    public UpdateFunksionaltesnifatmaddesi_Validator()
    {
        RuleFor(x => x.Id).NotEmpty();
        RuleFor(x => x.Madde).NotEmpty();
        RuleFor(x => x.Budceseviyyesininkodu).NotEmpty();
        RuleFor(x => x.ArdicilliqCapformaucun).NotNull();
        RuleFor(x => x.Tesviri).NotEmpty();
        RuleFor(x => x.Ustbolme).NotEmpty();
    }
}