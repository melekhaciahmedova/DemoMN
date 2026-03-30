using System.Collections.Generic;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;

namespace DemoMN.Application.Features.Kontragentler_Umumimelumats.Commands.BulkDeleteKontragentler_Umumimelumat;
public sealed record BulkDeleteKontragentler_UmumimelumatCommand(List<Guid> Ids) : IRequest<Result<int>>;