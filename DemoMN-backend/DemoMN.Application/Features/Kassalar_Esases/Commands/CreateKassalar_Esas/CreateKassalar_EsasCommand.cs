using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Kassalar_Esases.DTOs.Kassalar_Esas;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Kassalar_Esases.Commands.CreateKassalar_Esas;
public sealed record CreateKassalar_EsasCommand(string Adi, string Valyuta, string Identifikasiya, Guid Muessise_TabelimuessiselerId, Guid Catalog69c9533c035ef67479d606c9_EsasId) : IRequest<Result<CreateKassalar_EsasDto>>;