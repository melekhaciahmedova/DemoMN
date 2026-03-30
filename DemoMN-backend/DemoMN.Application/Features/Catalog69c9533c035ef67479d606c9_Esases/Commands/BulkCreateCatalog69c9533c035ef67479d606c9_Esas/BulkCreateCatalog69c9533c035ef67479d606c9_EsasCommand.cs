using System.Collections.Generic;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Catalog69c9533c035ef67479d606c9_Esases.DTOs.Catalog69c9533c035ef67479d606c9_Esas;

namespace DemoMN.Application.Features.Catalog69c9533c035ef67479d606c9_Esases.Commands.BulkCreateCatalog69c9533c035ef67479d606c9_Esas;
public sealed record BulkCreateCatalog69c9533c035ef67479d606c9_EsasCommand(List<BulkCreateCatalog69c9533c035ef67479d606c9_EsasDto> Items) : IRequest<Result<int>>;