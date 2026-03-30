using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.KesrDereceSayis.DTOs.KesrDereceSayi;

namespace DemoMN.Application.Features.KesrDereceSayis.Queries.PaginationKesrDereceSayis;
public sealed record PaginationKesrDereceSayiQuery(QueryParams QueryParams) : IRequest<Result<PagedResult<KesrDereceSayiDto>>>;