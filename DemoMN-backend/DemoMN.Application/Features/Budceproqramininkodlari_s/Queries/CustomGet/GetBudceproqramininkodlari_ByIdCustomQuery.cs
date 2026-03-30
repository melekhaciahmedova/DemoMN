
using MediatR;
using DemoMN.Application.Common.BaseGenerics;

namespace DemoMN.Application.Features.Budceproqramininkodlari_s.Queries.CustomGet;

public sealed record GetBudceproqramininkodlari_ByIdCustomQuery(
    Guid Id,
    string Fields
) : IRequest<Result<object>>;
