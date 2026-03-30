using System.Collections.Generic;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;

namespace DemoMN.Application.Features.Filiallar_s.Commands.BulkDeleteFiliallar_;
public sealed record BulkDeleteFiliallar_Command(List<Guid> Ids) : IRequest<Result<int>>;