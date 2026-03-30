using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Inzibatitesnifat_s.DTOs.Inzibatitesnifat_;

namespace DemoMN.Application.Features.Inzibatitesnifat_s.Commands.DeleteInzibatitesnifat_;
public sealed record DeleteInzibatitesnifat_Command(Guid Id) : IRequest<Result<DeleteInzibatitesnifat_Dto>>;