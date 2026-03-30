using System.Collections.Generic;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.ImzahuququolanSexsler_Esases.DTOs.ImzahuququolanSexsler_Esas;

namespace DemoMN.Application.Features.ImzahuququolanSexsler_Esases.Commands.BulkUpdateImzahuququolanSexsler_Esas;
public sealed record BulkUpdateImzahuququolanSexsler_EsasCommand(List<UpdateImzahuququolanSexsler_EsasDto> Items) : IRequest<Result<int>>;