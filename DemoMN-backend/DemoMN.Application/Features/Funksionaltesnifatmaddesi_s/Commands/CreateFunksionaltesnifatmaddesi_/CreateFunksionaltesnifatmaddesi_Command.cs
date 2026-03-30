using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Funksionaltesnifatmaddesi_s.DTOs.Funksionaltesnifatmaddesi_;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Funksionaltesnifatmaddesi_s.Commands.CreateFunksionaltesnifatmaddesi_;
public sealed record CreateFunksionaltesnifatmaddesi_Command(string Madde, string Budceseviyyesininkodu, decimal ArdicilliqCapformaucun, string Tesviri, string Ustbolme) : IRequest<Result<CreateFunksionaltesnifatmaddesi_Dto>>;