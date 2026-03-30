
using FluentValidation;

namespace DemoMN.Application.Features.Cinses.Queries.CustomGet;

public sealed class GetCinsByIdCustomValidator : AbstractValidator<GetCinsByIdCustomQuery>
{
    public GetCinsByIdCustomValidator()
    {
        RuleFor(x => x.Id).NotEmpty();
    }
}
