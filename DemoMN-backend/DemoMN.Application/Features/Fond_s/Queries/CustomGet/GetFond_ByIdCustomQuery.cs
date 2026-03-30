
using MediatR;
using DemoMN.Application.Common.BaseGenerics;

namespace DemoMN.Application.Features.Fond_s.Queries.CustomGet;

public sealed record GetFond_ByIdCustomQuery(
    Guid Id,
    string Fields
) : IRequest<Result<object>>;
