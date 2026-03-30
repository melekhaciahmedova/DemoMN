using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Bolme_s.DTOs.Bolme_;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Bolme_s.Commands.UpdateBolme_;
public sealed record UpdateBolme_Command(Guid Id, string Kod, string Bolme, bool Registerehereketedilmesin, string Tesviriad) : IRequest<Result<UpdateBolme_Dto>>;