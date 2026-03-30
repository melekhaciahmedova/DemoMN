using System.Collections.Generic;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;

namespace DemoMN.Application.Features.Vezifeler_Esases.Commands.BulkDeleteVezifeler_Esas;
public sealed record BulkDeleteVezifeler_EsasCommand(List<Guid> Ids) : IRequest<Result<int>>;