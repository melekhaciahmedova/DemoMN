using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Funksionaltesnifatmaddesi_s.DTOs.Funksionaltesnifatmaddesi_;

namespace DemoMN.Application.Features.Funksionaltesnifatmaddesi_s.Queries.GetFunksionaltesnifatmaddesi_ById;
public sealed record GetFunksionaltesnifatmaddesi_ByIdQuery(Guid Id) : IRequest<Result<Funksionaltesnifatmaddesi_Dto>>;