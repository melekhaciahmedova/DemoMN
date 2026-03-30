using System.Collections.Generic;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Valyutamezenneleris.DTOs.Valyutamezenneleri;

namespace DemoMN.Application.Features.Valyutamezenneleris.Commands.BulkCreateValyutamezenneleri;
public sealed record BulkCreateValyutamezenneleriCommand(List<BulkCreateValyutamezenneleriDto> Items) : IRequest<Result<int>>;