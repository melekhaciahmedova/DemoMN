using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Cinses.DTOs.Cins;

namespace DemoMN.Application.Features.Cinses.Queries.PaginationCinses;
public sealed record PaginationCinsQuery(QueryParams QueryParams) : IRequest<Result<PagedResult<CinsDto>>>;