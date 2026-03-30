
using FluentValidation;

namespace DemoMN.Application.Features.MuhasibatUcotundaHesablamaUsulus.Queries.CustomGet;

public sealed class GetMuhasibatUcotundaHesablamaUsuluByIdCustomValidator : AbstractValidator<GetMuhasibatUcotundaHesablamaUsuluByIdCustomQuery>
{
    public GetMuhasibatUcotundaHesablamaUsuluByIdCustomValidator()
    {
        RuleFor(x => x.Id).NotEmpty();
    }
}
