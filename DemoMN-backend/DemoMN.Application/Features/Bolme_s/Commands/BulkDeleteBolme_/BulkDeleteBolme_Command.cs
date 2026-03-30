using System.Collections.Generic;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;

namespace DemoMN.Application.Features.Bolme_s.Commands.BulkDeleteBolme_;
public sealed record BulkDeleteBolme_Command(List<Guid> Ids) : IRequest<Result<int>>;