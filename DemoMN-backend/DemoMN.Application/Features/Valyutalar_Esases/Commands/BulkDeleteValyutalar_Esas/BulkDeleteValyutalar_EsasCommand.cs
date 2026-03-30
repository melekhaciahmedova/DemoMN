using System.Collections.Generic;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;

namespace DemoMN.Application.Features.Valyutalar_Esases.Commands.BulkDeleteValyutalar_Esas;
public sealed record BulkDeleteValyutalar_EsasCommand(List<Guid> Ids) : IRequest<Result<int>>;