
using MediatR;
using DemoMN.Application.Common.BaseGenerics;

namespace DemoMN.Application.Features.Mexarics.Queries.CustomGet;

public sealed record GetMexaricByIdCustomQuery(
    Guid Id,
    string Fields
) : IRequest<Result<object>>;
