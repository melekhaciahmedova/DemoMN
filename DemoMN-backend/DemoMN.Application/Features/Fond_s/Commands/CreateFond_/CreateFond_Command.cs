using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Fond_s.DTOs.Fond_;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Fond_s.Commands.CreateFond_;
public sealed record CreateFond_Command(string Kod, string Adi) : IRequest<Result<CreateFond_Dto>>;