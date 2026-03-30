
using MediatR;
using DemoMN.Application.Common.BaseGenerics;

namespace DemoMN.Application.Features.Valyutalar_Esases.Queries.CustomGet;

public sealed record GetValyutalar_EsasByIdCustomQuery(
    Guid Id,
    string Fields
) : IRequest<Result<object>>;
