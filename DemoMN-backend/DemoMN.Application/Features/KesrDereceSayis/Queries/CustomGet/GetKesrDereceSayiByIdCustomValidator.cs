
using FluentValidation;

namespace DemoMN.Application.Features.KesrDereceSayis.Queries.CustomGet;

public sealed class GetKesrDereceSayiByIdCustomValidator : AbstractValidator<GetKesrDereceSayiByIdCustomQuery>
{
    public GetKesrDereceSayiByIdCustomValidator()
    {
        RuleFor(x => x.Id).NotEmpty();
    }
}
