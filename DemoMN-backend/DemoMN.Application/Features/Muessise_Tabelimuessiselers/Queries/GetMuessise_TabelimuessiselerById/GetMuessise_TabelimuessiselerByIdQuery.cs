using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Muessise_Tabelimuessiselers.DTOs.Muessise_Tabelimuessiseler;

namespace DemoMN.Application.Features.Muessise_Tabelimuessiselers.Queries.GetMuessise_TabelimuessiselerById;
public sealed record GetMuessise_TabelimuessiselerByIdQuery(Guid Id) : IRequest<Result<Muessise_TabelimuessiselerDto>>;