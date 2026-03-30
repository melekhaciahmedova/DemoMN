using FluentValidation;

namespace DemoMN.Application.Features.Budceproqramininkodlari_s.Commands.CreateBudceproqramininkodlari_
{
    public sealed class CreateBudceproqramininkodlari_Validator : AbstractValidator<CreateBudceproqramininkodlari_Command>
    {
        public CreateBudceproqramininkodlari_Validator()
        {
            RuleFor(x => x.Kod).NotEmpty();
            RuleFor(x => x.Adi).NotEmpty();
        }
    }
}