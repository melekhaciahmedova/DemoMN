using System.Collections.Generic;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.ImzahuququolanSexsler_Esases.DTOs.ImzahuququolanSexsler_Esas;

namespace DemoMN.Application.Features.ImzahuququolanSexsler_Esases.Commands.BulkCreateImzahuququolanSexsler_Esas;
public sealed record BulkCreateImzahuququolanSexsler_EsasCommand(List<BulkCreateImzahuququolanSexsler_EsasDto> Items) : IRequest<Result<int>>;