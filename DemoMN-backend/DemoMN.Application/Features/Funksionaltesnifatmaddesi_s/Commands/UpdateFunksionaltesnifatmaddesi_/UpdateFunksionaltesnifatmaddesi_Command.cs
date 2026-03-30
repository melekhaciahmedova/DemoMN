using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Funksionaltesnifatmaddesi_s.DTOs.Funksionaltesnifatmaddesi_;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Funksionaltesnifatmaddesi_s.Commands.UpdateFunksionaltesnifatmaddesi_;
public sealed record UpdateFunksionaltesnifatmaddesi_Command(Guid Id, string Madde, string Budceseviyyesininkodu, decimal ArdicilliqCapformaucun, string Tesviri, string Ustbolme) : IRequest<Result<UpdateFunksionaltesnifatmaddesi_Dto>>;