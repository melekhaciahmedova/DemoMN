using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Kassalar_Esases.DTOs.Kassalar_Esas;

namespace DemoMN.Application.Features.Kassalar_Esases.Commands.DeleteKassalar_Esas;
public sealed record DeleteKassalar_EsasCommand(Guid Id) : IRequest<Result<DeleteKassalar_EsasDto>>;