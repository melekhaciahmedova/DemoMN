
using MediatR;
using DemoMN.Application.Common.BaseGenerics;

namespace DemoMN.Application.Features.Catalog69c965fb035ef67479d606ca_Esases.Queries.CustomGet;

public sealed record GetCatalog69c965fb035ef67479d606ca_EsasByIdCustomQuery(
    Guid Id,
    string Fields
) : IRequest<Result<object>>;
