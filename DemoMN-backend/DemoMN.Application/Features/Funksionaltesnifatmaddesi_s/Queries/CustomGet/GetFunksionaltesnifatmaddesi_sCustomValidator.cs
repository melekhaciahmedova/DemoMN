
using FluentValidation;

namespace DemoMN.Application.Features.Funksionaltesnifatmaddesi_s.Queries.CustomGet;

public sealed class GetFunksionaltesnifatmaddesi_sCustomValidator : AbstractValidator<GetFunksionaltesnifatmaddesi_sCustomQuery>
{
    public GetFunksionaltesnifatmaddesi_sCustomValidator()
    {
        RuleFor(x => x.QueryParams).NotNull();
        RuleFor(x => x.QueryParams.PageNumber).GreaterThan(0);
        RuleFor(x => x.QueryParams.PageSize).GreaterThan(0);
    }
}
