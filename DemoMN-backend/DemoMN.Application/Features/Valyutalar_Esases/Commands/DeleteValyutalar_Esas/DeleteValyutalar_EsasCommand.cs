using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Valyutalar_Esases.DTOs.Valyutalar_Esas;

namespace DemoMN.Application.Features.Valyutalar_Esases.Commands.DeleteValyutalar_Esas;
public sealed record DeleteValyutalar_EsasCommand(Guid Id) : IRequest<Result<DeleteValyutalar_EsasDto>>;