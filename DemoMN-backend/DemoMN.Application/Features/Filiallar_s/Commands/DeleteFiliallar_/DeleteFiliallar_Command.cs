using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Filiallar_s.DTOs.Filiallar_;

namespace DemoMN.Application.Features.Filiallar_s.Commands.DeleteFiliallar_;
public sealed record DeleteFiliallar_Command(Guid Id) : IRequest<Result<DeleteFiliallar_Dto>>;