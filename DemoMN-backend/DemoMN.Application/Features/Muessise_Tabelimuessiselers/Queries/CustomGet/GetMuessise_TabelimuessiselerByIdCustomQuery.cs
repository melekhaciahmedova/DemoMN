
using MediatR;
using DemoMN.Application.Common.BaseGenerics;

namespace DemoMN.Application.Features.Muessise_Tabelimuessiselers.Queries.CustomGet;

public sealed record GetMuessise_TabelimuessiselerByIdCustomQuery(
    Guid Id,
    string Fields
) : IRequest<Result<object>>;
