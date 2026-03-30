using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Funksionaltesnifatmaddesi_s.DTOs.Funksionaltesnifatmaddesi_;

namespace DemoMN.Application.Features.Funksionaltesnifatmaddesi_s.Commands.DeleteFunksionaltesnifatmaddesi_;
public sealed record DeleteFunksionaltesnifatmaddesi_Command(Guid Id) : IRequest<Result<DeleteFunksionaltesnifatmaddesi_Dto>>;