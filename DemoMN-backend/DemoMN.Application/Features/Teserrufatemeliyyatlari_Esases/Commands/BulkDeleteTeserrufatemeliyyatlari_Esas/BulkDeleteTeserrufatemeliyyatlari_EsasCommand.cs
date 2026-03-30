using System.Collections.Generic;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;

namespace DemoMN.Application.Features.Teserrufatemeliyyatlari_Esases.Commands.BulkDeleteTeserrufatemeliyyatlari_Esas;
public sealed record BulkDeleteTeserrufatemeliyyatlari_EsasCommand(List<Guid> Ids) : IRequest<Result<int>>;