using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Kontragentler_Umumimelumats.DTOs.Kontragentler_Umumimelumat;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Kontragentler_Umumimelumats.Commands.UpdateKontragentler_Umumimelumat;
public sealed record UpdateKontragentler_UmumimelumatCommand(Guid Id, string Kodu, DateOnly Qeydiyyattarixi, string Qishuqadi, DateOnly Tevelludu, string Esasmenecer, string Seher, string VOEN, string ASK, string MTUTuzrekod, bool Techizatci, bool Musteri, bool Sairmunasibetler, bool Rabiteprovayderi, bool EDVteqdimedir, Guid KontragentinNovuId, Guid CinsId) : IRequest<Result<UpdateKontragentler_UmumimelumatDto>>;