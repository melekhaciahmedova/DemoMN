using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.HerbiUcotKateqoriyasis.DTOs.HerbiUcotKateqoriyasi;

namespace DemoMN.Application.Features.HerbiUcotKateqoriyasis.Queries.PaginationHerbiUcotKateqoriyasis;
public sealed record PaginationHerbiUcotKateqoriyasiQuery(QueryParams QueryParams) : IRequest<Result<PagedResult<HerbiUcotKateqoriyasiDto>>>;