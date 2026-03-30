
using FluentValidation;

namespace DemoMN.Application.Features.MelumatMenbeyis.Queries.CustomGet;

public sealed class GetMelumatMenbeyisCustomValidator : AbstractValidator<GetMelumatMenbeyisCustomQuery>
{
    public GetMelumatMenbeyisCustomValidator()
    {
        RuleFor(x => x.QueryParams).NotNull();
        RuleFor(x => x.QueryParams.PageNumber).GreaterThan(0);
        RuleFor(x => x.QueryParams.PageSize).GreaterThan(0);
    }
}
