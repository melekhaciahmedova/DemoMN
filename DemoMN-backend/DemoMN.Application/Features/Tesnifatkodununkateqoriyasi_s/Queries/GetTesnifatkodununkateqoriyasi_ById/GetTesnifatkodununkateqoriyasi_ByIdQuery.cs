using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Tesnifatkodununkateqoriyasi_s.DTOs.Tesnifatkodununkateqoriyasi_;

namespace DemoMN.Application.Features.Tesnifatkodununkateqoriyasi_s.Queries.GetTesnifatkodununkateqoriyasi_ById;
public sealed record GetTesnifatkodununkateqoriyasi_ByIdQuery(Guid Id) : IRequest<Result<Tesnifatkodununkateqoriyasi_Dto>>;