using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Valyutamezenneleris.DTOs.Valyutamezenneleri;

namespace DemoMN.Application.Features.Valyutamezenneleris.Queries.PaginationValyutamezenneleris;
public sealed record PaginationValyutamezenneleriQuery(QueryParams QueryParams, Guid? Valyutalar_EsasId = null) : IRequest<Result<PagedResult<ValyutamezenneleriDto>>>;