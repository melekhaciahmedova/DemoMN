using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Valyutamezenneleris.DTOs.Valyutamezenneleri;

namespace DemoMN.Application.Features.Valyutamezenneleris.Queries.GetValyutamezenneleriById;
public sealed record GetValyutamezenneleriByIdQuery(Guid Id) : IRequest<Result<ValyutamezenneleriDto>>;