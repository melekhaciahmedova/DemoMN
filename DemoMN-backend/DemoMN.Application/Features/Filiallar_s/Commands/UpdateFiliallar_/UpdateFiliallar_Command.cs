using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Filiallar_s.DTOs.Filiallar_;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Filiallar_s.Commands.UpdateFiliallar_;
public sealed record UpdateFiliallar_Command(Guid Id, string Kod, string Ad, string Qisaadi, decimal Ardicilliq, Guid? ParentId) : IRequest<Result<UpdateFiliallar_Dto>>;