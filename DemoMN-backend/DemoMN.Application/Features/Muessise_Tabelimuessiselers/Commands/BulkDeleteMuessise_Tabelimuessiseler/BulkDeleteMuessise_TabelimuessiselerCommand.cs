using System.Collections.Generic;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;

namespace DemoMN.Application.Features.Muessise_Tabelimuessiselers.Commands.BulkDeleteMuessise_Tabelimuessiseler;
public sealed record BulkDeleteMuessise_TabelimuessiselerCommand(List<Guid> Ids) : IRequest<Result<int>>;