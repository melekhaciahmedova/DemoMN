using System.Collections.Generic;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;

namespace DemoMN.Application.Features.Bankhesablari_Esases.Commands.BulkDeleteBankhesablari_Esas;
public sealed record BulkDeleteBankhesablari_EsasCommand(List<Guid> Ids) : IRequest<Result<int>>;