using FluentValidation;

namespace DemoMN.Application.Features.Funksionaltesnifatmaddesi_s.Commands.DeleteFunksionaltesnifatmaddesi_;
public class DeleteFunksionaltesnifatmaddesi_Validator : AbstractValidator<DeleteFunksionaltesnifatmaddesi_Command>
{
    public DeleteFunksionaltesnifatmaddesi_Validator()
    {
        RuleFor(x => x.Id).NotEmpty();
    }
}