using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Muessise_Tabelimuessiselers.DTOs.Muessise_Tabelimuessiseler;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Muessise_Tabelimuessiselers.Commands.UpdateMuessise_Tabelimuessiseler;
public sealed record UpdateMuessise_TabelimuessiselerCommand(Guid Id, string Tabelimuessiselerinadi, string VOEN, string Kodu, string Ardicilliq, string Serh, Guid Muessise_UmumimelumatId) : IRequest<Result<UpdateMuessise_TabelimuessiselerDto>>;