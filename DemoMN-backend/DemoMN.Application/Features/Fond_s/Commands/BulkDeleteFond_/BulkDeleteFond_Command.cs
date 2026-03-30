using System.Collections.Generic;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;

namespace DemoMN.Application.Features.Fond_s.Commands.BulkDeleteFond_;
public sealed record BulkDeleteFond_Command(List<Guid> Ids) : IRequest<Result<int>>;