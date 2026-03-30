using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Bolme_s.DTOs.Bolme_;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Bolme_s.Commands.CreateBolme_;
public sealed record CreateBolme_Command(string Kod, string Bolme, bool Registerehereketedilmesin, string Tesviriad) : IRequest<Result<CreateBolme_Dto>>;