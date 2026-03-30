
using MediatR;
using DemoMN.Application.Common.BaseGenerics;

namespace DemoMN.Application.Features.BolusdurmeBazasis.Queries.CustomGet;

public sealed record GetBolusdurmeBazasiByIdCustomQuery(
    Guid Id,
    string Fields
) : IRequest<Result<object>>;
