using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Budceproqramininkodlari_s.DTOs.Budceproqramininkodlari_;

namespace DemoMN.Application.Features.Budceproqramininkodlari_s.Queries.PaginationBudceproqramininkodlari_s;
public sealed record PaginationBudceproqramininkodlari_Query(QueryParams QueryParams) : IRequest<Result<PagedResult<Budceproqramininkodlari_Dto>>>;