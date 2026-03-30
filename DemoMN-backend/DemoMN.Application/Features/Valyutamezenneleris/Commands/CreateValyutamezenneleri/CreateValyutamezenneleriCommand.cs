using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Valyutamezenneleris.DTOs.Valyutamezenneleri;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Valyutamezenneleris.Commands.CreateValyutamezenneleri;
public sealed record CreateValyutamezenneleriCommand(DateOnly Mezennenintarixi, string Valyuta, decimal Mezenne, string Tambolunme, Guid Valyutalar_EsasId) : IRequest<Result<CreateValyutamezenneleriDto>>;