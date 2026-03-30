
using FluentValidation;

namespace DemoMN.Application.Features.Novs.Queries.CustomGet;

public sealed class GetNovByIdCustomValidator : AbstractValidator<GetNovByIdCustomQuery>
{
    public GetNovByIdCustomValidator()
    {
        RuleFor(x => x.Id).NotEmpty();
    }
}
