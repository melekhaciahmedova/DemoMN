using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.KontragentinNovus.DTOs.KontragentinNovu;

namespace DemoMN.Application.Features.KontragentinNovus.Queries.PaginationKontragentinNovus;
public sealed record PaginationKontragentinNovuQuery(QueryParams QueryParams) : IRequest<Result<PagedResult<KontragentinNovuDto>>>;