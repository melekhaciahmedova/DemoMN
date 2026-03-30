using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Tesdiqedensexslerucunrollar_s.DTOs.Tesdiqedensexslerucunrollar_;

namespace DemoMN.Application.Features.Tesdiqedensexslerucunrollar_s.Queries.PaginationTesdiqedensexslerucunrollar_s;
public sealed record PaginationTesdiqedensexslerucunrollar_Query(QueryParams QueryParams, Guid? MesuliyyetRoluId = null) : IRequest<Result<PagedResult<Tesdiqedensexslerucunrollar_Dto>>>;