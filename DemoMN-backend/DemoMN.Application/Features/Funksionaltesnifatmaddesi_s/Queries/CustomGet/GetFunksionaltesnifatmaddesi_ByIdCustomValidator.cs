
using FluentValidation;

namespace DemoMN.Application.Features.Funksionaltesnifatmaddesi_s.Queries.CustomGet;

public sealed class GetFunksionaltesnifatmaddesi_ByIdCustomValidator : AbstractValidator<GetFunksionaltesnifatmaddesi_ByIdCustomQuery>
{
    public GetFunksionaltesnifatmaddesi_ByIdCustomValidator()
    {
        RuleFor(x => x.Id).NotEmpty();
    }
}
