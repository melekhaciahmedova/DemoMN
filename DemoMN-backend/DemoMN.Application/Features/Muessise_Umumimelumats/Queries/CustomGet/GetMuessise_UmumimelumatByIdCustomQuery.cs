
using MediatR;
using DemoMN.Application.Common.BaseGenerics;

namespace DemoMN.Application.Features.Muessise_Umumimelumats.Queries.CustomGet;

public sealed record GetMuessise_UmumimelumatByIdCustomQuery(
    Guid Id,
    string Fields
) : IRequest<Result<object>>;
