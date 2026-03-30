using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Bolme_s.DTOs.Bolme_;

namespace DemoMN.Application.Features.Bolme_s.Queries.GetBolme_ById;
public sealed record GetBolme_ByIdQuery(Guid Id) : IRequest<Result<Bolme_Dto>>;