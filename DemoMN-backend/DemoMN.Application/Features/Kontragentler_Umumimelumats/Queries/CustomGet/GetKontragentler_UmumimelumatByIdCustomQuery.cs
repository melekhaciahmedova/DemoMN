
using MediatR;
using DemoMN.Application.Common.BaseGenerics;

namespace DemoMN.Application.Features.Kontragentler_Umumimelumats.Queries.CustomGet;

public sealed record GetKontragentler_UmumimelumatByIdCustomQuery(
    Guid Id,
    string Fields
) : IRequest<Result<object>>;
