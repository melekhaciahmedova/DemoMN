using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Bolme_s.DTOs.Bolme_;

namespace DemoMN.Application.Features.Bolme_s.Commands.DeleteBolme_;
public sealed record DeleteBolme_Command(Guid Id) : IRequest<Result<DeleteBolme_Dto>>;