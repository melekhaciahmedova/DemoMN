
using MediatR;
using DemoMN.Application.Common.BaseGenerics;

namespace DemoMN.Application.Features.MuhasibatUcotundaHesablamaUsulus.Queries.CustomGet;

public sealed record GetMuhasibatUcotundaHesablamaUsuluByIdCustomQuery(
    Guid Id,
    string Fields
) : IRequest<Result<object>>;
