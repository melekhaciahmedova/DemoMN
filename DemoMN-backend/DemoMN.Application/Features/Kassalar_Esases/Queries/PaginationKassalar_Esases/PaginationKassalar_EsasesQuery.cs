using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Kassalar_Esases.DTOs.Kassalar_Esas;

namespace DemoMN.Application.Features.Kassalar_Esases.Queries.PaginationKassalar_Esases;
public sealed record PaginationKassalar_EsasQuery(QueryParams QueryParams, Guid? Muessise_TabelimuessiselerId = null, Guid? Catalog69c9533c035ef67479d606c9_EsasId = null) : IRequest<Result<PagedResult<Kassalar_EsasDto>>>;