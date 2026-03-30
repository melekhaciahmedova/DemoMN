
using FluentValidation;

namespace DemoMN.Application.Features.MelumatMenbeyis.Queries.CustomGet;

public sealed class GetMelumatMenbeyiByIdCustomValidator : AbstractValidator<GetMelumatMenbeyiByIdCustomQuery>
{
    public GetMelumatMenbeyiByIdCustomValidator()
    {
        RuleFor(x => x.Id).NotEmpty();
    }
}
