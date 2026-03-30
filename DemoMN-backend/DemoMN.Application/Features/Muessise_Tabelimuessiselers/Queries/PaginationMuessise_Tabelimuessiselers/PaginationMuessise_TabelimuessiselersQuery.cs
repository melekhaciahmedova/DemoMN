using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Muessise_Tabelimuessiselers.DTOs.Muessise_Tabelimuessiseler;

namespace DemoMN.Application.Features.Muessise_Tabelimuessiselers.Queries.PaginationMuessise_Tabelimuessiselers;
public sealed record PaginationMuessise_TabelimuessiselerQuery(QueryParams QueryParams, Guid? Muessise_UmumimelumatId = null) : IRequest<Result<PagedResult<Muessise_TabelimuessiselerDto>>>;