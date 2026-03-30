
using FluentValidation;

namespace DemoMN.Application.Features.Filiallar_s.Queries.CustomGet;

public sealed class GetFiliallar_ByIdCustomValidator : AbstractValidator<GetFiliallar_ByIdCustomQuery>
{
    public GetFiliallar_ByIdCustomValidator()
    {
        RuleFor(x => x.Id).NotEmpty();
    }
}
