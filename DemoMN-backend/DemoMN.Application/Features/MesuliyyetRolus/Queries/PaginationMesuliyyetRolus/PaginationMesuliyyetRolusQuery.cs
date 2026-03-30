using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.MesuliyyetRolus.DTOs.MesuliyyetRolu;

namespace DemoMN.Application.Features.MesuliyyetRolus.Queries.PaginationMesuliyyetRolus;
public sealed record PaginationMesuliyyetRoluQuery(QueryParams QueryParams) : IRequest<Result<PagedResult<MesuliyyetRoluDto>>>;