
using MediatR;
using DemoMN.Application.Common.BaseGenerics;

namespace DemoMN.Application.Features.Fealiyyetistiqameti_Esases.Queries.CustomGet;

public sealed record GetFealiyyetistiqameti_EsasByIdCustomQuery(
    Guid Id,
    string Fields
) : IRequest<Result<object>>;
