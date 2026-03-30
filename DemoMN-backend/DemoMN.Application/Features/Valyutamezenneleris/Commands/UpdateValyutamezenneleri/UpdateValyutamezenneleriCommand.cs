using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Valyutamezenneleris.DTOs.Valyutamezenneleri;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Valyutamezenneleris.Commands.UpdateValyutamezenneleri;
public sealed record UpdateValyutamezenneleriCommand(Guid Id, DateOnly Mezennenintarixi, string Valyuta, decimal Mezenne, string Tambolunme, Guid Valyutalar_EsasId) : IRequest<Result<UpdateValyutamezenneleriDto>>;