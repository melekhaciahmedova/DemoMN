using System.Collections.Generic;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;

namespace DemoMN.Application.Features.Funksionaltesnifatmaddesi_s.Commands.BulkDeleteFunksionaltesnifatmaddesi_;
public sealed record BulkDeleteFunksionaltesnifatmaddesi_Command(List<Guid> Ids) : IRequest<Result<int>>;