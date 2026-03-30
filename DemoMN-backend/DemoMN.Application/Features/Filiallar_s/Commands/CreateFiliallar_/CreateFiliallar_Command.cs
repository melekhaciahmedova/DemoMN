using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Filiallar_s.DTOs.Filiallar_;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Filiallar_s.Commands.CreateFiliallar_;
public sealed record CreateFiliallar_Command(string Kod, string Ad, string Qisaadi, decimal Ardicilliq, Guid? ParentId) : IRequest<Result<CreateFiliallar_Dto>>;