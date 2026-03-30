using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Tesnifatkodununkateqoriyasi_s.DTOs.Tesnifatkodununkateqoriyasi_;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Tesnifatkodununkateqoriyasi_s.Commands.UpdateTesnifatkodununkateqoriyasi_;
public sealed record UpdateTesnifatkodununkateqoriyasi_Command(Guid Id, string Kod, string Adi) : IRequest<Result<UpdateTesnifatkodununkateqoriyasi_Dto>>;