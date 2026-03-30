using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Tesdiqedensexslerucunrollar_s.DTOs.Tesdiqedensexslerucunrollar_;

namespace DemoMN.Application.Features.Tesdiqedensexslerucunrollar_s.Commands.DeleteTesdiqedensexslerucunrollar_;
public sealed record DeleteTesdiqedensexslerucunrollar_Command(Guid Id) : IRequest<Result<DeleteTesdiqedensexslerucunrollar_Dto>>;