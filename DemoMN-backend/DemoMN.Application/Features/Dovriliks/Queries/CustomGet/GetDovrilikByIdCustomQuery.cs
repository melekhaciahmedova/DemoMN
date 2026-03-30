
using MediatR;
using DemoMN.Application.Common.BaseGenerics;

namespace DemoMN.Application.Features.Dovriliks.Queries.CustomGet;

public sealed record GetDovrilikByIdCustomQuery(
    Guid Id,
    string Fields
) : IRequest<Result<object>>;
