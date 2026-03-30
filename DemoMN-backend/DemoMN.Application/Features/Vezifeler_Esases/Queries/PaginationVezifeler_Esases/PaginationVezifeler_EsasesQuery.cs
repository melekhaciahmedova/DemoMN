using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Vezifeler_Esases.DTOs.Vezifeler_Esas;

namespace DemoMN.Application.Features.Vezifeler_Esases.Queries.PaginationVezifeler_Esases;
public sealed record PaginationVezifeler_EsasQuery(QueryParams QueryParams, Guid? HerbiUcotKateqoriyasiId = null) : IRequest<Result<PagedResult<Vezifeler_EsasDto>>>;