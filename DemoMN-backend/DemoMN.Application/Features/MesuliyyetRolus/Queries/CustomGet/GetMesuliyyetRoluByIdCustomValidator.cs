
using FluentValidation;

namespace DemoMN.Application.Features.MesuliyyetRolus.Queries.CustomGet;

public sealed class GetMesuliyyetRoluByIdCustomValidator : AbstractValidator<GetMesuliyyetRoluByIdCustomQuery>
{
    public GetMesuliyyetRoluByIdCustomValidator()
    {
        RuleFor(x => x.Id).NotEmpty();
    }
}
