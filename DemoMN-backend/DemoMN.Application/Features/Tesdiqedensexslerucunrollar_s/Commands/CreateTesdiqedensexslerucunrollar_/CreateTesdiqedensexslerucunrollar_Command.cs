using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Tesdiqedensexslerucunrollar_s.DTOs.Tesdiqedensexslerucunrollar_;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Tesdiqedensexslerucunrollar_s.Commands.CreateTesdiqedensexslerucunrollar_;
public sealed record CreateTesdiqedensexslerucunrollar_Command(string Kod, string Capucun, bool Yonlendirmeyeicazeverilir, Guid MesuliyyetRoluId) : IRequest<Result<CreateTesdiqedensexslerucunrollar_Dto>>;