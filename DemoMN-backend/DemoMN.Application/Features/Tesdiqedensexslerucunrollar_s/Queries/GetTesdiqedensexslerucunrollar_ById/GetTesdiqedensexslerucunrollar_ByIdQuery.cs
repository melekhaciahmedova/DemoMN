using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Tesdiqedensexslerucunrollar_s.DTOs.Tesdiqedensexslerucunrollar_;

namespace DemoMN.Application.Features.Tesdiqedensexslerucunrollar_s.Queries.GetTesdiqedensexslerucunrollar_ById;
public sealed record GetTesdiqedensexslerucunrollar_ByIdQuery(Guid Id) : IRequest<Result<Tesdiqedensexslerucunrollar_Dto>>;