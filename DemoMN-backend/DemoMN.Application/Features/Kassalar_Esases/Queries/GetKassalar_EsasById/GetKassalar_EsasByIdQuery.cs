using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Kassalar_Esases.DTOs.Kassalar_Esas;

namespace DemoMN.Application.Features.Kassalar_Esases.Queries.GetKassalar_EsasById;
public sealed record GetKassalar_EsasByIdQuery(Guid Id) : IRequest<Result<Kassalar_EsasDto>>;