
using MediatR;
using DemoMN.Application.Common.BaseGenerics;

namespace DemoMN.Application.Features.HesabinNovus.Queries.CustomGet;

public sealed record GetHesabinNovuByIdCustomQuery(
    Guid Id,
    string Fields
) : IRequest<Result<object>>;
