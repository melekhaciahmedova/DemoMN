
using FluentValidation;

namespace DemoMN.Application.Features.Mexarics.Queries.CustomGet;

public sealed class GetMexaricByIdCustomValidator : AbstractValidator<GetMexaricByIdCustomQuery>
{
    public GetMexaricByIdCustomValidator()
    {
        RuleFor(x => x.Id).NotEmpty();
    }
}
