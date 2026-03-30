using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Valyutalar_Esases.DTOs.Valyutalar_Esas;

namespace DemoMN.Application.Features.Valyutalar_Esases.Queries.GetValyutalar_EsasById;
public sealed record GetValyutalar_EsasByIdQuery(Guid Id) : IRequest<Result<Valyutalar_EsasDto>>;