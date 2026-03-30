using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Fond_s.DTOs.Fond_;

namespace DemoMN.Application.Features.Fond_s.Queries.PaginationFond_s;
public sealed record PaginationFond_Query(QueryParams QueryParams) : IRequest<Result<PagedResult<Fond_Dto>>>;