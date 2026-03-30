
using MediatR;
using DemoMN.Application.Common.BaseGenerics;

namespace DemoMN.Application.Features.Inzibatitesnifat_s.Queries.CustomGet;

public sealed record GetInzibatitesnifat_ByIdCustomQuery(
    Guid Id,
    string Fields
) : IRequest<Result<object>>;
