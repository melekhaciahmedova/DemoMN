using System.Collections.Generic;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;

namespace DemoMN.Application.Features.Inzibatitesnifat_s.Commands.BulkDeleteInzibatitesnifat_;
public sealed record BulkDeleteInzibatitesnifat_Command(List<Guid> Ids) : IRequest<Result<int>>;