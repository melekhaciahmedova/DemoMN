
using FluentValidation;

namespace DemoMN.Application.Features.Tesnifatkodununkateqoriyasi_s.Queries.CustomGet;

public sealed class GetTesnifatkodununkateqoriyasi_sCustomValidator : AbstractValidator<GetTesnifatkodununkateqoriyasi_sCustomQuery>
{
    public GetTesnifatkodununkateqoriyasi_sCustomValidator()
    {
        RuleFor(x => x.QueryParams).NotNull();
        RuleFor(x => x.QueryParams.PageNumber).GreaterThan(0);
        RuleFor(x => x.QueryParams.PageSize).GreaterThan(0);
    }
}
