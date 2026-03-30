
using FluentValidation;

namespace DemoMN.Application.Features.Tesnifatkodununkateqoriyasi_s.Queries.CustomGet;

public sealed class GetTesnifatkodununkateqoriyasi_ByIdCustomValidator : AbstractValidator<GetTesnifatkodununkateqoriyasi_ByIdCustomQuery>
{
    public GetTesnifatkodununkateqoriyasi_ByIdCustomValidator()
    {
        RuleFor(x => x.Id).NotEmpty();
    }
}
