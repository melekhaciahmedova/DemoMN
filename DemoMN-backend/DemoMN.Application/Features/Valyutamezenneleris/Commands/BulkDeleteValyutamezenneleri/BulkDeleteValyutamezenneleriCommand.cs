using System.Collections.Generic;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;

namespace DemoMN.Application.Features.Valyutamezenneleris.Commands.BulkDeleteValyutamezenneleri;
public sealed record BulkDeleteValyutamezenneleriCommand(List<Guid> Ids) : IRequest<Result<int>>;