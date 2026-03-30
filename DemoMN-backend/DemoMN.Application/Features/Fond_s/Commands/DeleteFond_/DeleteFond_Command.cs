using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Fond_s.DTOs.Fond_;

namespace DemoMN.Application.Features.Fond_s.Commands.DeleteFond_;
public sealed record DeleteFond_Command(Guid Id) : IRequest<Result<DeleteFond_Dto>>;