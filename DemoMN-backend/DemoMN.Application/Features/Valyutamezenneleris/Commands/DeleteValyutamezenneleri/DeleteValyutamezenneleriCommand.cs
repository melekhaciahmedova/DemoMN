using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Valyutamezenneleris.DTOs.Valyutamezenneleri;

namespace DemoMN.Application.Features.Valyutamezenneleris.Commands.DeleteValyutamezenneleri;
public sealed record DeleteValyutamezenneleriCommand(Guid Id) : IRequest<Result<DeleteValyutamezenneleriDto>>;