using System.Collections.Generic;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Fealiyyetistiqameti_Esases.DTOs.Fealiyyetistiqameti_Esas;

namespace DemoMN.Application.Features.Fealiyyetistiqameti_Esases.Commands.BulkUpdateFealiyyetistiqameti_Esas;
public sealed record BulkUpdateFealiyyetistiqameti_EsasCommand(List<UpdateFealiyyetistiqameti_EsasDto> Items) : IRequest<Result<int>>;