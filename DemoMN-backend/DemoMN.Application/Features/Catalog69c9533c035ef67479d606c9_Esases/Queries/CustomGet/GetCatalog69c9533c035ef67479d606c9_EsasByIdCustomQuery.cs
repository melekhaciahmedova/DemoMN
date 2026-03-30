
using MediatR;
using DemoMN.Application.Common.BaseGenerics;

namespace DemoMN.Application.Features.Catalog69c9533c035ef67479d606c9_Esases.Queries.CustomGet;

public sealed record GetCatalog69c9533c035ef67479d606c9_EsasByIdCustomQuery(
    Guid Id,
    string Fields
) : IRequest<Result<object>>;
