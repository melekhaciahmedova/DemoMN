using FluentValidation;

namespace DemoMN.Application.Features.Budceproqramininkodlari_s.Commands.DeleteBudceproqramininkodlari_;
public class DeleteBudceproqramininkodlari_Validator : AbstractValidator<DeleteBudceproqramininkodlari_Command>
{
    public DeleteBudceproqramininkodlari_Validator()
    {
        RuleFor(x => x.Id).NotEmpty();
    }
}