using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.FealiyyetNovus.DTOs.FealiyyetNovu;

namespace DemoMN.Application.Features.FealiyyetNovus.Queries.PaginationFealiyyetNovus;
public sealed record PaginationFealiyyetNovuQuery(QueryParams QueryParams) : IRequest<Result<PagedResult<FealiyyetNovuDto>>>;