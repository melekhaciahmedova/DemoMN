using System.Collections.Generic;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Vezifeler_Esases.DTOs.Vezifeler_Esas;

namespace DemoMN.Application.Features.Vezifeler_Esases.Commands.BulkCreateVezifeler_Esas;
public sealed record BulkCreateVezifeler_EsasCommand(List<BulkCreateVezifeler_EsasDto> Items) : IRequest<Result<int>>;