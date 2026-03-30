
using FluentValidation;

namespace DemoMN.Application.Features.Medaxils.Queries.CustomGet;

public sealed class GetMedaxilByIdCustomValidator : AbstractValidator<GetMedaxilByIdCustomQuery>
{
    public GetMedaxilByIdCustomValidator()
    {
        RuleFor(x => x.Id).NotEmpty();
    }
}
