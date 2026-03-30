
using MediatR;
using DemoMN.Application.Common.BaseGenerics;

namespace DemoMN.Application.Features.MesuliyyetRolus.Queries.CustomGet;

public sealed record GetMesuliyyetRoluByIdCustomQuery(
    Guid Id,
    string Fields
) : IRequest<Result<object>>;
