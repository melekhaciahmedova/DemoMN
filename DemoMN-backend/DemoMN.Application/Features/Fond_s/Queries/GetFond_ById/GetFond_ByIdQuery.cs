using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Fond_s.DTOs.Fond_;

namespace DemoMN.Application.Features.Fond_s.Queries.GetFond_ById;
public sealed record GetFond_ByIdQuery(Guid Id) : IRequest<Result<Fond_Dto>>;