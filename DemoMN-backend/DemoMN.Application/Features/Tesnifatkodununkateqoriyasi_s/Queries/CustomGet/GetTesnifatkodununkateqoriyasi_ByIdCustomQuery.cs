
using MediatR;
using DemoMN.Application.Common.BaseGenerics;

namespace DemoMN.Application.Features.Tesnifatkodununkateqoriyasi_s.Queries.CustomGet;

public sealed record GetTesnifatkodununkateqoriyasi_ByIdCustomQuery(
    Guid Id,
    string Fields
) : IRequest<Result<object>>;
