using System.Collections.Generic;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Kassalar_Esases.DTOs.Kassalar_Esas;

namespace DemoMN.Application.Features.Kassalar_Esases.Commands.BulkUpdateKassalar_Esas;
public sealed record BulkUpdateKassalar_EsasCommand(List<UpdateKassalar_EsasDto> Items) : IRequest<Result<int>>;