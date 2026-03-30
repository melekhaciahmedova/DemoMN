using System.Collections.Generic;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;

namespace DemoMN.Application.Features.Fealiyyetistiqameti_Esases.Commands.BulkDeleteFealiyyetistiqameti_Esas;
public sealed record BulkDeleteFealiyyetistiqameti_EsasCommand(List<Guid> Ids) : IRequest<Result<int>>;