using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Inzibatitesnifat_s.DTOs.Inzibatitesnifat_;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Inzibatitesnifat_s.Commands.CreateInzibatitesnifat_;
public sealed record CreateInzibatitesnifat_Command(string Kod, string Adi, string Tesviri) : IRequest<Result<CreateInzibatitesnifat_Dto>>;