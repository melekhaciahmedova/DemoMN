using System.Collections.Generic;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Fealiyyetistiqameti_Esases.DTOs.Fealiyyetistiqameti_Esas;

namespace DemoMN.Application.Features.Fealiyyetistiqameti_Esases.Commands.BulkCreateFealiyyetistiqameti_Esas;
public sealed record BulkCreateFealiyyetistiqameti_EsasCommand(List<BulkCreateFealiyyetistiqameti_EsasDto> Items) : IRequest<Result<int>>;