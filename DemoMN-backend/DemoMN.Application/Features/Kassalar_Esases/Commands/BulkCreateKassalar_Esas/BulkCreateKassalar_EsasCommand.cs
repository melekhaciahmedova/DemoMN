using System.Collections.Generic;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Kassalar_Esases.DTOs.Kassalar_Esas;

namespace DemoMN.Application.Features.Kassalar_Esases.Commands.BulkCreateKassalar_Esas;
public sealed record BulkCreateKassalar_EsasCommand(List<BulkCreateKassalar_EsasDto> Items) : IRequest<Result<int>>;