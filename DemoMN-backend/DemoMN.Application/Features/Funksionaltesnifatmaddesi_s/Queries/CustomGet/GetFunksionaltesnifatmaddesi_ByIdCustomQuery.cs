
using MediatR;
using DemoMN.Application.Common.BaseGenerics;

namespace DemoMN.Application.Features.Funksionaltesnifatmaddesi_s.Queries.CustomGet;

public sealed record GetFunksionaltesnifatmaddesi_ByIdCustomQuery(
    Guid Id,
    string Fields
) : IRequest<Result<object>>;
