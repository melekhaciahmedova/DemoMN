using System.Collections.Generic;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Tesdiqedensexslerucunrollar_s.DTOs.Tesdiqedensexslerucunrollar_;

namespace DemoMN.Application.Features.Tesdiqedensexslerucunrollar_s.Commands.BulkCreateTesdiqedensexslerucunrollar_;
public sealed record BulkCreateTesdiqedensexslerucunrollar_Command(List<BulkCreateTesdiqedensexslerucunrollar_Dto> Items) : IRequest<Result<int>>;