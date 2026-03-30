using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Filiallar_s.DTOs.Filiallar_;

namespace DemoMN.Application.Features.Filiallar_s.Queries.PaginationFiliallar_s;
public sealed record PaginationFiliallar_Query(QueryParams QueryParams) : IRequest<Result<PagedResult<Filiallar_Dto>>>;