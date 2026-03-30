using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Inzibatitesnifat_s.DTOs.Inzibatitesnifat_;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Inzibatitesnifat_s.Commands.UpdateInzibatitesnifat_;
public sealed record UpdateInzibatitesnifat_Command(Guid Id, string Kod, string Adi, string Tesviri) : IRequest<Result<UpdateInzibatitesnifat_Dto>>;