using System.Collections.Generic;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;

namespace DemoMN.Application.Features.ImzahuququolanSexsler_Esases.Commands.BulkDeleteImzahuququolanSexsler_Esas;
public sealed record BulkDeleteImzahuququolanSexsler_EsasCommand(List<Guid> Ids) : IRequest<Result<int>>;