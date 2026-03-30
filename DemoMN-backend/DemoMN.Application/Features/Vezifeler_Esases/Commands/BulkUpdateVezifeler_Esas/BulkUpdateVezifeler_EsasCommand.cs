using System.Collections.Generic;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Vezifeler_Esases.DTOs.Vezifeler_Esas;

namespace DemoMN.Application.Features.Vezifeler_Esases.Commands.BulkUpdateVezifeler_Esas;
public sealed record BulkUpdateVezifeler_EsasCommand(List<UpdateVezifeler_EsasDto> Items) : IRequest<Result<int>>;