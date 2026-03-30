using System.Collections.Generic;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Catalog69c965fb035ef67479d606ca_Esases.DTOs.Catalog69c965fb035ef67479d606ca_Esas;

namespace DemoMN.Application.Features.Catalog69c965fb035ef67479d606ca_Esases.Commands.BulkCreateCatalog69c965fb035ef67479d606ca_Esas;
public sealed record BulkCreateCatalog69c965fb035ef67479d606ca_EsasCommand(List<BulkCreateCatalog69c965fb035ef67479d606ca_EsasDto> Items) : IRequest<Result<int>>;