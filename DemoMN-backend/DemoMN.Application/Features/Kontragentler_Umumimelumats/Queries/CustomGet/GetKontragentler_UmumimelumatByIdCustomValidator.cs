
using FluentValidation;

namespace DemoMN.Application.Features.Kontragentler_Umumimelumats.Queries.CustomGet;

public sealed class GetKontragentler_UmumimelumatByIdCustomValidator : AbstractValidator<GetKontragentler_UmumimelumatByIdCustomQuery>
{
    public GetKontragentler_UmumimelumatByIdCustomValidator()
    {
        RuleFor(x => x.Id).NotEmpty();
    }
}
