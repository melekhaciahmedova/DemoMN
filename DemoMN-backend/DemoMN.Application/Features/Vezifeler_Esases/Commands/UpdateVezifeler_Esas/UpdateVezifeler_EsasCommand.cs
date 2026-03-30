using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Vezifeler_Esases.DTOs.Vezifeler_Esas;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Vezifeler_Esases.Commands.UpdateVezifeler_Esas;
public sealed record UpdateVezifeler_EsasCommand(Guid Id, string Adi, string Qisaadi, decimal Ardicilliq, bool Vezifestatcedvelinedaxiledilib, bool Vezifestatcedvelindencixarilibvebutarixdenistifadeedilmir, DateOnly Tarix, DateOnly Tarix_, bool Zereregoreelavehaqq_Zereregoreelavehaqqodenilir, decimal Zereregoreelavehaqq_Emsal, Guid HerbiUcotKateqoriyasiId) : IRequest<Result<UpdateVezifeler_EsasDto>>;