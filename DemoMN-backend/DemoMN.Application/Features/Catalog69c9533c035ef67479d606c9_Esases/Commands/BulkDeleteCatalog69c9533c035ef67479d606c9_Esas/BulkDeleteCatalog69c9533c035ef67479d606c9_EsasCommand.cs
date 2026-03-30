using System.Collections.Generic;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;

namespace DemoMN.Application.Features.Catalog69c9533c035ef67479d606c9_Esases.Commands.BulkDeleteCatalog69c9533c035ef67479d606c9_Esas;
public sealed record BulkDeleteCatalog69c9533c035ef67479d606c9_EsasCommand(List<Guid> Ids) : IRequest<Result<int>>;