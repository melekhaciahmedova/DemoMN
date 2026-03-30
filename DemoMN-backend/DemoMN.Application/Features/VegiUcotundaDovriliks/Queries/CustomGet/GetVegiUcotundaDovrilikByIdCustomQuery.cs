
using MediatR;
using DemoMN.Application.Common.BaseGenerics;

namespace DemoMN.Application.Features.VegiUcotundaDovriliks.Queries.CustomGet;

public sealed record GetVegiUcotundaDovrilikByIdCustomQuery(
    Guid Id,
    string Fields
) : IRequest<Result<object>>;
