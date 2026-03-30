using System.Collections.Generic;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;

namespace DemoMN.Application.Features.Kassalar_Esases.Commands.BulkDeleteKassalar_Esas;
public sealed record BulkDeleteKassalar_EsasCommand(List<Guid> Ids) : IRequest<Result<int>>;