using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Muessise_Tabelimuessiselers.DTOs.Muessise_Tabelimuessiseler;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Muessise_Tabelimuessiselers.Commands.CreateMuessise_Tabelimuessiseler;
public sealed record CreateMuessise_TabelimuessiselerCommand(string Tabelimuessiselerinadi, string VOEN, string Kodu, string Ardicilliq, string Serh, Guid Muessise_UmumimelumatId) : IRequest<Result<CreateMuessise_TabelimuessiselerDto>>;