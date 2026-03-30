using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Teserrufatemeliyyatlari_Esases.DTOs.Teserrufatemeliyyatlari_Esas;

namespace DemoMN.Application.Features.Teserrufatemeliyyatlari_Esases.Queries.GetTeserrufatemeliyyatlari_EsasById;
public sealed record GetTeserrufatemeliyyatlari_EsasByIdQuery(Guid Id) : IRequest<Result<Teserrufatemeliyyatlari_EsasDto>>;