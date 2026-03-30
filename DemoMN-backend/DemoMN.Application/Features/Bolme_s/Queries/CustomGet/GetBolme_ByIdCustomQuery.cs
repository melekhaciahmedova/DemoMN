
using MediatR;
using DemoMN.Application.Common.BaseGenerics;

namespace DemoMN.Application.Features.Bolme_s.Queries.CustomGet;

public sealed record GetBolme_ByIdCustomQuery(
    Guid Id,
    string Fields
) : IRequest<Result<object>>;
