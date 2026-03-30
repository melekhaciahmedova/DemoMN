
using FluentValidation;

namespace DemoMN.Application.Features.Senedlerintesdiqlenmesimarsrutu_ModalForms.Queries.CustomGet;

public sealed class GetSenedlerintesdiqlenmesimarsrutu_ModalFormsCustomValidator : AbstractValidator<GetSenedlerintesdiqlenmesimarsrutu_ModalFormsCustomQuery>
{
    public GetSenedlerintesdiqlenmesimarsrutu_ModalFormsCustomValidator()
    {
        RuleFor(x => x.QueryParams).NotNull();
        RuleFor(x => x.QueryParams.PageNumber).GreaterThan(0);
        RuleFor(x => x.QueryParams.PageSize).GreaterThan(0);
    }
}
