using System.Collections.Generic;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Valyutalar_Esases.DTOs.Valyutalar_Esas;

namespace DemoMN.Application.Features.Valyutalar_Esases.Commands.BulkUpdateValyutalar_Esas;
public sealed record BulkUpdateValyutalar_EsasCommand(List<UpdateValyutalar_EsasDto> Items) : IRequest<Result<int>>;