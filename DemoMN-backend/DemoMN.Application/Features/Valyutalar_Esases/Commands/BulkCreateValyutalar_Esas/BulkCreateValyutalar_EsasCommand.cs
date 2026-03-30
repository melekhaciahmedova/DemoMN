using System.Collections.Generic;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Valyutalar_Esases.DTOs.Valyutalar_Esas;

namespace DemoMN.Application.Features.Valyutalar_Esases.Commands.BulkCreateValyutalar_Esas;
public sealed record BulkCreateValyutalar_EsasCommand(List<BulkCreateValyutalar_EsasDto> Items) : IRequest<Result<int>>;