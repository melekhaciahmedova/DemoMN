using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Budceproqramininkodlari_s.DTOs.Budceproqramininkodlari_;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Budceproqramininkodlari_s.Commands.UpdateBudceproqramininkodlari_;
public sealed record UpdateBudceproqramininkodlari_Command(Guid Id, string Kod, string Adi) : IRequest<Result<UpdateBudceproqramininkodlari_Dto>>;