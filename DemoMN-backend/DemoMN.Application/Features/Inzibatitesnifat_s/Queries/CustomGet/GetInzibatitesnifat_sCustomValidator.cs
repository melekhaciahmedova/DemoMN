
using FluentValidation;

namespace DemoMN.Application.Features.Inzibatitesnifat_s.Queries.CustomGet;

public sealed class GetInzibatitesnifat_sCustomValidator : AbstractValidator<GetInzibatitesnifat_sCustomQuery>
{
    public GetInzibatitesnifat_sCustomValidator()
    {
        RuleFor(x => x.QueryParams).NotNull();
        RuleFor(x => x.QueryParams.PageNumber).GreaterThan(0);
        RuleFor(x => x.QueryParams.PageSize).GreaterThan(0);
    }
}
