using System.Collections.Generic;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Inzibatitesnifat_s.DTOs.Inzibatitesnifat_;

namespace DemoMN.Application.Features.Inzibatitesnifat_s.Commands.BulkUpdateInzibatitesnifat_;
public sealed record BulkUpdateInzibatitesnifat_Command(List<UpdateInzibatitesnifat_Dto> Items) : IRequest<Result<int>>;