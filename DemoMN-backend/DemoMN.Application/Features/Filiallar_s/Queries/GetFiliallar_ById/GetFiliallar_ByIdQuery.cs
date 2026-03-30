using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Filiallar_s.DTOs.Filiallar_;

namespace DemoMN.Application.Features.Filiallar_s.Queries.GetFiliallar_ById;
public sealed record GetFiliallar_ByIdQuery(Guid Id) : IRequest<Result<Filiallar_Dto>>;