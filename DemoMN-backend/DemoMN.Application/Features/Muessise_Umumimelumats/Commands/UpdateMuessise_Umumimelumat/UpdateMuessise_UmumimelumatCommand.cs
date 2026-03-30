using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Muessise_Umumimelumats.DTOs.Muessise_Umumimelumat;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Muessise_Umumimelumats.Commands.UpdateMuessise_Umumimelumat;
public sealed record UpdateMuessise_UmumimelumatCommand(Guid Id, string Nomre, string Kod, string Basmuessise, string TextBox, string Fizikisexs, string VOEN, string Prefiks, string XIUXOninadi, string XNKninadi, string Baskreditserencamcisininadi, string Baskreditserencamcisinininzibatikodu, string Qeydiyyattarixi, string XNKninkodu, string Adlari_Adi, string Adlari_Qisaadi, string Adlari_Tamadi, string Adlari_Isadi, decimal Adlari_Ardicilliq, string Adlari_Serh, Guid NovId) : IRequest<Result<UpdateMuessise_UmumimelumatDto>>;