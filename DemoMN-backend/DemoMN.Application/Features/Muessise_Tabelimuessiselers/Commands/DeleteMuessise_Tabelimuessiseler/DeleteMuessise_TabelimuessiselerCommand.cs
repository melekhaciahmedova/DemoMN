using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Muessise_Tabelimuessiselers.DTOs.Muessise_Tabelimuessiseler;

namespace DemoMN.Application.Features.Muessise_Tabelimuessiselers.Commands.DeleteMuessise_Tabelimuessiseler;
public sealed record DeleteMuessise_TabelimuessiselerCommand(Guid Id) : IRequest<Result<DeleteMuessise_TabelimuessiselerDto>>;