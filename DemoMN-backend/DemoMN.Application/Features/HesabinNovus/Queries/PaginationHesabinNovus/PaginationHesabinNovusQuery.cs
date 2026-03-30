using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.HesabinNovus.DTOs.HesabinNovu;

namespace DemoMN.Application.Features.HesabinNovus.Queries.PaginationHesabinNovus;
public sealed record PaginationHesabinNovuQuery(QueryParams QueryParams) : IRequest<Result<PagedResult<HesabinNovuDto>>>;