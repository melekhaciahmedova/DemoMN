using System.Collections.Generic;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;

namespace DemoMN.Application.Features.Muessise_Umumimelumats.Commands.BulkDeleteMuessise_Umumimelumat;
public sealed record BulkDeleteMuessise_UmumimelumatCommand(List<Guid> Ids) : IRequest<Result<int>>;