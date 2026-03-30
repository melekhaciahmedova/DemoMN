using System.Collections.Generic;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Tesdiqedensexslerucunrollar_s.DTOs.Tesdiqedensexslerucunrollar_;

namespace DemoMN.Application.Features.Tesdiqedensexslerucunrollar_s.Commands.BulkUpdateTesdiqedensexslerucunrollar_;
public sealed record BulkUpdateTesdiqedensexslerucunrollar_Command(List<UpdateTesdiqedensexslerucunrollar_Dto> Items) : IRequest<Result<int>>;