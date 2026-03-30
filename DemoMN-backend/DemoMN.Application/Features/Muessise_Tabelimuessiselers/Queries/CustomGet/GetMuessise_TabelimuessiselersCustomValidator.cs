
using FluentValidation;

namespace DemoMN.Application.Features.Muessise_Tabelimuessiselers.Queries.CustomGet;

public sealed class GetMuessise_TabelimuessiselersCustomValidator : AbstractValidator<GetMuessise_TabelimuessiselersCustomQuery>
{
    public GetMuessise_TabelimuessiselersCustomValidator()
    {
        RuleFor(x => x.QueryParams).NotNull();
        RuleFor(x => x.QueryParams.PageNumber).GreaterThan(0);
        RuleFor(x => x.QueryParams.PageSize).GreaterThan(0);
    }
}
