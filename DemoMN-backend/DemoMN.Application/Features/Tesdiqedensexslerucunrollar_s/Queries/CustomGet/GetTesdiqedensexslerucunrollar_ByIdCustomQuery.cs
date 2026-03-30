
using MediatR;
using DemoMN.Application.Common.BaseGenerics;

namespace DemoMN.Application.Features.Tesdiqedensexslerucunrollar_s.Queries.CustomGet;

public sealed record GetTesdiqedensexslerucunrollar_ByIdCustomQuery(
    Guid Id,
    string Fields
) : IRequest<Result<object>>;
