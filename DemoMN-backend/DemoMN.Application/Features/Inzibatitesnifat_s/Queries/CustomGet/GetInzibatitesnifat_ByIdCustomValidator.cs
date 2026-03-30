
using FluentValidation;

namespace DemoMN.Application.Features.Inzibatitesnifat_s.Queries.CustomGet;

public sealed class GetInzibatitesnifat_ByIdCustomValidator : AbstractValidator<GetInzibatitesnifat_ByIdCustomQuery>
{
    public GetInzibatitesnifat_ByIdCustomValidator()
    {
        RuleFor(x => x.Id).NotEmpty();
    }
}
