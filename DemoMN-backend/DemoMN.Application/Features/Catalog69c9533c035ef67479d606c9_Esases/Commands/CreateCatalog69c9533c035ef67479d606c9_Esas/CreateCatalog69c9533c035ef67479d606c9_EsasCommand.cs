using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Catalog69c9533c035ef67479d606c9_Esases.DTOs.Catalog69c9533c035ef67479d606c9_Esas;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Catalog69c9533c035ef67479d606c9_Esases.Commands.CreateCatalog69c9533c035ef67479d606c9_Esas;
public sealed record CreateCatalog69c9533c035ef67479d606c9_EsasCommand(string TextBox) : IRequest<Result<CreateCatalog69c9533c035ef67479d606c9_EsasDto>>;