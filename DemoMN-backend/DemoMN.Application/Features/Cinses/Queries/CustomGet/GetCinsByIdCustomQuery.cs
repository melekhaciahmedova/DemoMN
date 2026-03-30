
using MediatR;
using DemoMN.Application.Common.BaseGenerics;

namespace DemoMN.Application.Features.Cinses.Queries.CustomGet;

public sealed record GetCinsByIdCustomQuery(
    Guid Id,
    string Fields
) : IRequest<Result<object>>;
