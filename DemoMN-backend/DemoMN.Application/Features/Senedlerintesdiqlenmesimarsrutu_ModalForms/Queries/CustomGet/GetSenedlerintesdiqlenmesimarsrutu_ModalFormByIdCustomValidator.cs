
using FluentValidation;

namespace DemoMN.Application.Features.Senedlerintesdiqlenmesimarsrutu_ModalForms.Queries.CustomGet;

public sealed class GetSenedlerintesdiqlenmesimarsrutu_ModalFormByIdCustomValidator : AbstractValidator<GetSenedlerintesdiqlenmesimarsrutu_ModalFormByIdCustomQuery>
{
    public GetSenedlerintesdiqlenmesimarsrutu_ModalFormByIdCustomValidator()
    {
        RuleFor(x => x.Id).NotEmpty();
    }
}
