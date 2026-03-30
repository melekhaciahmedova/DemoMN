using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Tesnifatkodununkateqoriyasi_s.DTOs.Tesnifatkodununkateqoriyasi_;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Tesnifatkodununkateqoriyasi_s.Commands.CreateTesnifatkodununkateqoriyasi_;
public sealed record CreateTesnifatkodununkateqoriyasi_Command(string Kod, string Adi) : IRequest<Result<CreateTesnifatkodununkateqoriyasi_Dto>>;