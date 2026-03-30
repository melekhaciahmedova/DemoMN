
using MediatR;
using DemoMN.Application.Common.BaseGenerics;

namespace DemoMN.Application.Features.Medaxils.Queries.CustomGet;

public sealed record GetMedaxilByIdCustomQuery(
    Guid Id,
    string Fields
) : IRequest<Result<object>>;
