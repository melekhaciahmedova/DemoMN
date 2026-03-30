
using FluentValidation;

namespace DemoMN.Application.Features.VegiUcotundaDovriliks.Queries.CustomGet;

public sealed class GetVegiUcotundaDovrilikByIdCustomValidator : AbstractValidator<GetVegiUcotundaDovrilikByIdCustomQuery>
{
    public GetVegiUcotundaDovrilikByIdCustomValidator()
    {
        RuleFor(x => x.Id).NotEmpty();
    }
}
