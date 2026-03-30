using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Valyutalar_Esases.DTOs.Valyutalar_Esas;

namespace DemoMN.Application.Features.Valyutalar_Esases.Queries.PaginationValyutalar_Esases;
public sealed record PaginationValyutalar_EsasQuery(QueryParams QueryParams, Guid? CinsId = null, Guid? KesrDereceSayiId = null) : IRequest<Result<PagedResult<Valyutalar_EsasDto>>>;