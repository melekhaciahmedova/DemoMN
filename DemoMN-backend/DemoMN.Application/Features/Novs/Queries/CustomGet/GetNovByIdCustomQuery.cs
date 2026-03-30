
using MediatR;
using DemoMN.Application.Common.BaseGenerics;

namespace DemoMN.Application.Features.Novs.Queries.CustomGet;

public sealed record GetNovByIdCustomQuery(
    Guid Id,
    string Fields
) : IRequest<Result<object>>;
