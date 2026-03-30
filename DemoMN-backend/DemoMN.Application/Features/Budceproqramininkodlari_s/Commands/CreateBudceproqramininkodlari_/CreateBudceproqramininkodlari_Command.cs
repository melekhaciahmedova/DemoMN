using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Budceproqramininkodlari_s.DTOs.Budceproqramininkodlari_;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Budceproqramininkodlari_s.Commands.CreateBudceproqramininkodlari_;
public sealed record CreateBudceproqramininkodlari_Command(string Kod, string Adi) : IRequest<Result<CreateBudceproqramininkodlari_Dto>>;