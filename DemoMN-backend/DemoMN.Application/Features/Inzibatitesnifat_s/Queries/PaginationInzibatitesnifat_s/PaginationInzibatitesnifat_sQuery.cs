using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Inzibatitesnifat_s.DTOs.Inzibatitesnifat_;

namespace DemoMN.Application.Features.Inzibatitesnifat_s.Queries.PaginationInzibatitesnifat_s;
public sealed record PaginationInzibatitesnifat_Query(QueryParams QueryParams) : IRequest<Result<PagedResult<Inzibatitesnifat_Dto>>>;