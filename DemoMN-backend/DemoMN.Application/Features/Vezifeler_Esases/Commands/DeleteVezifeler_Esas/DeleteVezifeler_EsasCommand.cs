using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Vezifeler_Esases.DTOs.Vezifeler_Esas;

namespace DemoMN.Application.Features.Vezifeler_Esases.Commands.DeleteVezifeler_Esas;
public sealed record DeleteVezifeler_EsasCommand(Guid Id) : IRequest<Result<DeleteVezifeler_EsasDto>>;