
using FluentValidation;

namespace DemoMN.Application.Features.Dovriliks.Queries.CustomGet;

public sealed class GetDovrilikByIdCustomValidator : AbstractValidator<GetDovrilikByIdCustomQuery>
{
    public GetDovrilikByIdCustomValidator()
    {
        RuleFor(x => x.Id).NotEmpty();
    }
}
