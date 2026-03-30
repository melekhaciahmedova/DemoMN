using System.Collections.Generic;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Inzibatitesnifat_s.DTOs.Inzibatitesnifat_;

namespace DemoMN.Application.Features.Inzibatitesnifat_s.Commands.BulkCreateInzibatitesnifat_;
public sealed record BulkCreateInzibatitesnifat_Command(List<BulkCreateInzibatitesnifat_Dto> Items) : IRequest<Result<int>>;