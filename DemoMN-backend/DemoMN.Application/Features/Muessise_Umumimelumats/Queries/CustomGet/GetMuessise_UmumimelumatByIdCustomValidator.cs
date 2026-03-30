
using FluentValidation;

namespace DemoMN.Application.Features.Muessise_Umumimelumats.Queries.CustomGet;

public sealed class GetMuessise_UmumimelumatByIdCustomValidator : AbstractValidator<GetMuessise_UmumimelumatByIdCustomQuery>
{
    public GetMuessise_UmumimelumatByIdCustomValidator()
    {
        RuleFor(x => x.Id).NotEmpty();
    }
}
