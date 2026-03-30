using System.Collections.Generic;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Muessise_Tabelimuessiselers.DTOs.Muessise_Tabelimuessiseler;

namespace DemoMN.Application.Features.Muessise_Tabelimuessiselers.Commands.BulkCreateMuessise_Tabelimuessiseler;
public sealed record BulkCreateMuessise_TabelimuessiselerCommand(List<BulkCreateMuessise_TabelimuessiselerDto> Items) : IRequest<Result<int>>;