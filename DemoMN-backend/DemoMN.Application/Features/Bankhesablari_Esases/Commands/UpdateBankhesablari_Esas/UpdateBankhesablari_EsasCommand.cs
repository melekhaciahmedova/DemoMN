using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Bankhesablari_Esases.DTOs.Bankhesablari_Esas;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Bankhesablari_Esases.Commands.UpdateBankhesablari_Esas;
public sealed record UpdateBankhesablari_EsasCommand(Guid Id, string Adi, string Hesabinnomresi, string Xezinehesabkodu, IsOlkeDaxilinde IsOlkeDaxilinde, bool Esashesab, bool Muxbirlesmedenezerealma, bool Odemeuzreerizelerolmadanpulvesaitlerininsilinmesineicazever, bool Hesabbaglidir, decimal Odenisinicramuddetigun, bool Esas_Bankrekvizitlerinideyis, string Esas_BEK, string Esas_SWIFTBIC, string Esas_Adi, string Esas_Muxbirhesab, string Esas_Seher, bool Null_Odemelerdigerbankdaacilmismuxbirhesablarvasitesileaparilir, bool Null_Bankrekvizitlerinideyis, string Null_BEK, string Null_SWIFTBIC, string Null_Muxbirhesab, string Null_Adi, string Null_Seher, Guid Muessise_TabelimuessiselerId, Guid HesabinNovuId, Guid ValyutamezenneleriId) : IRequest<Result<UpdateBankhesablari_EsasDto>>;