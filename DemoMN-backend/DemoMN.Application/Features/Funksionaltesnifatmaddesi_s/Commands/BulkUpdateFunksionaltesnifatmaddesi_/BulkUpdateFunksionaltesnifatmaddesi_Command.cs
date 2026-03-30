using System.Collections.Generic;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Funksionaltesnifatmaddesi_s.DTOs.Funksionaltesnifatmaddesi_;

namespace DemoMN.Application.Features.Funksionaltesnifatmaddesi_s.Commands.BulkUpdateFunksionaltesnifatmaddesi_;
public sealed record BulkUpdateFunksionaltesnifatmaddesi_Command(List<UpdateFunksionaltesnifatmaddesi_Dto> Items) : IRequest<Result<int>>;