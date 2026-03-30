
using MediatR;
using DemoMN.Application.Common.BaseGenerics;

namespace DemoMN.Application.Features.FealiyyetNovus.Queries.CustomGet;

public sealed record GetFealiyyetNovuByIdCustomQuery(
    Guid Id,
    string Fields
) : IRequest<Result<object>>;
