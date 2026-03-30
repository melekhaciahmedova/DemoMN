using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Tesdiqedensexslerucunrollar_s.DTOs.Tesdiqedensexslerucunrollar_;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Tesdiqedensexslerucunrollar_s.Commands.UpdateTesdiqedensexslerucunrollar_;
public sealed record UpdateTesdiqedensexslerucunrollar_Command(Guid Id, string Kod, string Capucun, bool Yonlendirmeyeicazeverilir, Guid MesuliyyetRoluId) : IRequest<Result<UpdateTesdiqedensexslerucunrollar_Dto>>;