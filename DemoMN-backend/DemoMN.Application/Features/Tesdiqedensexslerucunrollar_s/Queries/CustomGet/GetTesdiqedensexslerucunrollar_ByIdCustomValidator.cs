
using FluentValidation;

namespace DemoMN.Application.Features.Tesdiqedensexslerucunrollar_s.Queries.CustomGet;

public sealed class GetTesdiqedensexslerucunrollar_ByIdCustomValidator : AbstractValidator<GetTesdiqedensexslerucunrollar_ByIdCustomQuery>
{
    public GetTesdiqedensexslerucunrollar_ByIdCustomValidator()
    {
        RuleFor(x => x.Id).NotEmpty();
    }
}
