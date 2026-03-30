using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Fealiyyetistiqameti_Esases.DTOs.Fealiyyetistiqameti_Esas;

namespace DemoMN.Application.Features.Fealiyyetistiqameti_Esases.Queries.PaginationFealiyyetistiqameti_Esases;
public sealed record PaginationFealiyyetistiqameti_EsasQuery(QueryParams QueryParams) : IRequest<Result<PagedResult<Fealiyyetistiqameti_EsasDto>>>;