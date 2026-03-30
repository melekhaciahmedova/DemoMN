using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Fond_s.DTOs.Fond_;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Fond_s.Commands.UpdateFond_;
public sealed record UpdateFond_Command(Guid Id, string Kod, string Adi) : IRequest<Result<UpdateFond_Dto>>;