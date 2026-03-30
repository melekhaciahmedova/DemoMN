using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Funksionaltesnifatmaddesi_s.DTOs.Funksionaltesnifatmaddesi_;

namespace DemoMN.Application.Features.Funksionaltesnifatmaddesi_s.Queries.PaginationFunksionaltesnifatmaddesi_s;
public sealed record PaginationFunksionaltesnifatmaddesi_Query(QueryParams QueryParams) : IRequest<Result<PagedResult<Funksionaltesnifatmaddesi_Dto>>>;