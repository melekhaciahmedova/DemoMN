
using FluentValidation;

namespace DemoMN.Application.Features.Fond_s.Queries.CustomGet;

public sealed class GetFond_ByIdCustomValidator : AbstractValidator<GetFond_ByIdCustomQuery>
{
    public GetFond_ByIdCustomValidator()
    {
        RuleFor(x => x.Id).NotEmpty();
    }
}
