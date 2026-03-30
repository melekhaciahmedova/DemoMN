using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Tesnifatkodununkateqoriyasi_s.DTOs.Tesnifatkodununkateqoriyasi_;

namespace DemoMN.Application.Features.Tesnifatkodununkateqoriyasi_s.Queries.PaginationTesnifatkodununkateqoriyasi_s;
public sealed record PaginationTesnifatkodununkateqoriyasi_Query(QueryParams QueryParams) : IRequest<Result<PagedResult<Tesnifatkodununkateqoriyasi_Dto>>>;