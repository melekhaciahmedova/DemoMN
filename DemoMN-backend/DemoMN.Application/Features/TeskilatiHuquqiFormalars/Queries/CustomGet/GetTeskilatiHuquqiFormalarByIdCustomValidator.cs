
using FluentValidation;

namespace DemoMN.Application.Features.TeskilatiHuquqiFormalars.Queries.CustomGet;

public sealed class GetTeskilatiHuquqiFormalarByIdCustomValidator : AbstractValidator<GetTeskilatiHuquqiFormalarByIdCustomQuery>
{
    public GetTeskilatiHuquqiFormalarByIdCustomValidator()
    {
        RuleFor(x => x.Id).NotEmpty();
    }
}
