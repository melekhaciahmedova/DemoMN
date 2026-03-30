using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Vezifeler_Esases.DTOs.Vezifeler_Esas;

namespace DemoMN.Application.Features.Vezifeler_Esases.Queries.GetVezifeler_EsasById;
public sealed record GetVezifeler_EsasByIdQuery(Guid Id) : IRequest<Result<Vezifeler_EsasDto>>;