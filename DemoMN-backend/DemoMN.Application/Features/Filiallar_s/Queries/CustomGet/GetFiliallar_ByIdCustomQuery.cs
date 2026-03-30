
using MediatR;
using DemoMN.Application.Common.BaseGenerics;

namespace DemoMN.Application.Features.Filiallar_s.Queries.CustomGet;

public sealed record GetFiliallar_ByIdCustomQuery(
    Guid Id,
    string Fields
) : IRequest<Result<object>>;
