using System.Collections.Generic;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Valyutamezenneleris.DTOs.Valyutamezenneleri;

namespace DemoMN.Application.Features.Valyutamezenneleris.Commands.BulkUpdateValyutamezenneleri;
public sealed record BulkUpdateValyutamezenneleriCommand(List<UpdateValyutamezenneleriDto> Items) : IRequest<Result<int>>;