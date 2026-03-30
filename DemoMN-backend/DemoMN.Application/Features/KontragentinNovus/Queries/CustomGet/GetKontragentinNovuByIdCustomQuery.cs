
using MediatR;
using DemoMN.Application.Common.BaseGenerics;

namespace DemoMN.Application.Features.KontragentinNovus.Queries.CustomGet;

public sealed record GetKontragentinNovuByIdCustomQuery(
    Guid Id,
    string Fields
) : IRequest<Result<object>>;
