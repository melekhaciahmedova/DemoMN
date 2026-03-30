
using MediatR;
using DemoMN.Application.Common.BaseGenerics;

namespace DemoMN.Application.Features.HerbiUcotKateqoriyasis.Queries.CustomGet;

public sealed record GetHerbiUcotKateqoriyasiByIdCustomQuery(
    Guid Id,
    string Fields
) : IRequest<Result<object>>;
