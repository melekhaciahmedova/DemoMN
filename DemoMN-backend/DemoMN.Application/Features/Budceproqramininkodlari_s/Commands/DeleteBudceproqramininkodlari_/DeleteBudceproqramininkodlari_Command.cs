using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Budceproqramininkodlari_s.DTOs.Budceproqramininkodlari_;

namespace DemoMN.Application.Features.Budceproqramininkodlari_s.Commands.DeleteBudceproqramininkodlari_;
public sealed record DeleteBudceproqramininkodlari_Command(Guid Id) : IRequest<Result<DeleteBudceproqramininkodlari_Dto>>;