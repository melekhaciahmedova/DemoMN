
using MediatR;
using DemoMN.Application.Common.BaseGenerics;

namespace DemoMN.Application.Features.Bankhesablari_Esases.Queries.CustomGet;

public sealed record GetBankhesablari_EsasByIdCustomQuery(
    Guid Id,
    string Fields
) : IRequest<Result<object>>;
