
using FluentValidation;

namespace DemoMN.Application.Features.MuhasibatUcotundaHesablamaUsulus.Queries.CustomGet;

public sealed class GetMuhasibatUcotundaHesablamaUsulusCustomValidator : AbstractValidator<GetMuhasibatUcotundaHesablamaUsulusCustomQuery>
{
    public GetMuhasibatUcotundaHesablamaUsulusCustomValidator()
    {
        RuleFor(x => x.QueryParams).NotNull();
        RuleFor(x => x.QueryParams.PageNumber).GreaterThan(0);
        RuleFor(x => x.QueryParams.PageSize).GreaterThan(0);
    }
}
