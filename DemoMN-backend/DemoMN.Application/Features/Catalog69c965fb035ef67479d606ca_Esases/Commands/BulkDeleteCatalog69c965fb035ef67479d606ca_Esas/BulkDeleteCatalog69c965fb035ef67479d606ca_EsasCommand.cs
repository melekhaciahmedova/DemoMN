using System.Collections.Generic;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;

namespace DemoMN.Application.Features.Catalog69c965fb035ef67479d606ca_Esases.Commands.BulkDeleteCatalog69c965fb035ef67479d606ca_Esas;
public sealed record BulkDeleteCatalog69c965fb035ef67479d606ca_EsasCommand(List<Guid> Ids) : IRequest<Result<int>>;