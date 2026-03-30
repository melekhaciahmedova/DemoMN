
using MediatR;
using DemoMN.Application.Common.BaseGenerics;

namespace DemoMN.Application.Features.FerqlerNovus.Queries.CustomGet;

public sealed record GetFerqlerNovuByIdCustomQuery(
    Guid Id,
    string Fields
) : IRequest<Result<object>>;
