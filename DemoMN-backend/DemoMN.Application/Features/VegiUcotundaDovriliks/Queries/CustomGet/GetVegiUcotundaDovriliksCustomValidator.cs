
using FluentValidation;

namespace DemoMN.Application.Features.VegiUcotundaDovriliks.Queries.CustomGet;

public sealed class GetVegiUcotundaDovriliksCustomValidator : AbstractValidator<GetVegiUcotundaDovriliksCustomQuery>
{
    public GetVegiUcotundaDovriliksCustomValidator()
    {
        RuleFor(x => x.QueryParams).NotNull();
        RuleFor(x => x.QueryParams.PageNumber).GreaterThan(0);
        RuleFor(x => x.QueryParams.PageSize).GreaterThan(0);
    }
}
