
using MediatR;
using DemoMN.Application.Common.BaseGenerics;

namespace DemoMN.Application.Features.Teserrufatemeliyyatlari_Esases.Queries.CustomGet;

public sealed record GetTeserrufatemeliyyatlari_EsasByIdCustomQuery(
    Guid Id,
    string Fields
) : IRequest<Result<object>>;
