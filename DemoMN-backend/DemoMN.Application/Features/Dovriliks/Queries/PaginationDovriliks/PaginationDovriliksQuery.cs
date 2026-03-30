using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Dovriliks.DTOs.Dovrilik;

namespace DemoMN.Application.Features.Dovriliks.Queries.PaginationDovriliks;
public sealed record PaginationDovrilikQuery(QueryParams QueryParams) : IRequest<Result<PagedResult<DovrilikDto>>>;