using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Inzibatitesnifat_s.DTOs.Inzibatitesnifat_;

namespace DemoMN.Application.Features.Inzibatitesnifat_s.Queries.GetInzibatitesnifat_ById;
public sealed record GetInzibatitesnifat_ByIdQuery(Guid Id) : IRequest<Result<Inzibatitesnifat_Dto>>;