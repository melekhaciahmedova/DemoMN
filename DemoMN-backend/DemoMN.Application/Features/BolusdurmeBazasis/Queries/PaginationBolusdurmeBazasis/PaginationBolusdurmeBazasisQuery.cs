using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.BolusdurmeBazasis.DTOs.BolusdurmeBazasi;

namespace DemoMN.Application.Features.BolusdurmeBazasis.Queries.PaginationBolusdurmeBazasis;
public sealed record PaginationBolusdurmeBazasiQuery(QueryParams QueryParams) : IRequest<Result<PagedResult<BolusdurmeBazasiDto>>>;