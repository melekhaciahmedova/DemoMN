
using FluentValidation;

namespace DemoMN.Application.Features.MesuliyyetRolus.Queries.CustomGet;

public sealed class GetMesuliyyetRolusCustomValidator : AbstractValidator<GetMesuliyyetRolusCustomQuery>
{
    public GetMesuliyyetRolusCustomValidator()
    {
        RuleFor(x => x.QueryParams).NotNull();
        RuleFor(x => x.QueryParams.PageNumber).GreaterThan(0);
        RuleFor(x => x.QueryParams.PageSize).GreaterThan(0);
    }
}
