
using MediatR;
using DemoMN.Application.Common.BaseGenerics;

namespace DemoMN.Application.Features.Valyutamezenneleris.Queries.CustomGet;

public sealed record GetValyutamezenneleriByIdCustomQuery(
    Guid Id,
    string Fields
) : IRequest<Result<object>>;
