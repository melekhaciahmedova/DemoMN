
using MediatR;
using DemoMN.Application.Common.BaseGenerics;

namespace DemoMN.Application.Features.Vezifeler_Esases.Queries.CustomGet;

public sealed record GetVezifeler_EsasByIdCustomQuery(
    Guid Id,
    string Fields
) : IRequest<Result<object>>;
