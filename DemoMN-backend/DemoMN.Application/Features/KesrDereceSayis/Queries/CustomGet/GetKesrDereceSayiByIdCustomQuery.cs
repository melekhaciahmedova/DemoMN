
using MediatR;
using DemoMN.Application.Common.BaseGenerics;

namespace DemoMN.Application.Features.KesrDereceSayis.Queries.CustomGet;

public sealed record GetKesrDereceSayiByIdCustomQuery(
    Guid Id,
    string Fields
) : IRequest<Result<object>>;
