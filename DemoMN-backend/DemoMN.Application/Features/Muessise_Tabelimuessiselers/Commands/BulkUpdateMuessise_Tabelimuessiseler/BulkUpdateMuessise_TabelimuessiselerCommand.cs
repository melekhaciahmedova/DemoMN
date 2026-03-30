using System.Collections.Generic;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Muessise_Tabelimuessiselers.DTOs.Muessise_Tabelimuessiseler;

namespace DemoMN.Application.Features.Muessise_Tabelimuessiselers.Commands.BulkUpdateMuessise_Tabelimuessiseler;
public sealed record BulkUpdateMuessise_TabelimuessiselerCommand(List<UpdateMuessise_TabelimuessiselerDto> Items) : IRequest<Result<int>>;