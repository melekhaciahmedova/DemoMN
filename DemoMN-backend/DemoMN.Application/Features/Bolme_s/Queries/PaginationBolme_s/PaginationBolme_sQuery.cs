using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Bolme_s.DTOs.Bolme_;

namespace DemoMN.Application.Features.Bolme_s.Queries.PaginationBolme_s;
public sealed record PaginationBolme_Query(QueryParams QueryParams) : IRequest<Result<PagedResult<Bolme_Dto>>>;