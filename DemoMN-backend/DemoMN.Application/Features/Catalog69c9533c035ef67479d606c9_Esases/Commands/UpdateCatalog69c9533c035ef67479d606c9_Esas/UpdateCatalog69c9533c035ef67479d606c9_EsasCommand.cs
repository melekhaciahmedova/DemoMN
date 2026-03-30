using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Catalog69c9533c035ef67479d606c9_Esases.DTOs.Catalog69c9533c035ef67479d606c9_Esas;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Catalog69c9533c035ef67479d606c9_Esases.Commands.UpdateCatalog69c9533c035ef67479d606c9_Esas;
public sealed record UpdateCatalog69c9533c035ef67479d606c9_EsasCommand(Guid Id, string TextBox) : IRequest<Result<UpdateCatalog69c9533c035ef67479d606c9_EsasDto>>;