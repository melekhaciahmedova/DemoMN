using System.Collections.Generic;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;

namespace DemoMN.Application.Features.Tesdiqedensexslerucunrollar_s.Commands.BulkDeleteTesdiqedensexslerucunrollar_;
public sealed record BulkDeleteTesdiqedensexslerucunrollar_Command(List<Guid> Ids) : IRequest<Result<int>>;