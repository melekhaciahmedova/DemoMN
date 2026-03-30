using System.Collections.Generic;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Funksionaltesnifatmaddesi_s.DTOs.Funksionaltesnifatmaddesi_;

namespace DemoMN.Application.Features.Funksionaltesnifatmaddesi_s.Commands.BulkCreateFunksionaltesnifatmaddesi_;
public sealed record BulkCreateFunksionaltesnifatmaddesi_Command(List<BulkCreateFunksionaltesnifatmaddesi_Dto> Items) : IRequest<Result<int>>;