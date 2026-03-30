
using MediatR;
using DemoMN.Application.Common.BaseGenerics;

namespace DemoMN.Application.Features.Kassalar_Esases.Queries.CustomGet;

public sealed record GetKassalar_EsasByIdCustomQuery(
    Guid Id,
    string Fields
) : IRequest<Result<object>>;
