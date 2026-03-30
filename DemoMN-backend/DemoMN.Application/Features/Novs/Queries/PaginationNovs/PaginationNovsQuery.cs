using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Novs.DTOs.Nov;

namespace DemoMN.Application.Features.Novs.Queries.PaginationNovs;
public sealed record PaginationNovQuery(QueryParams QueryParams) : IRequest<Result<PagedResult<NovDto>>>;