using System.Collections.Generic;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Bolme_s.DTOs.Bolme_;

namespace DemoMN.Application.Features.Bolme_s.Commands.BulkCreateBolme_;
public sealed record BulkCreateBolme_Command(List<BulkCreateBolme_Dto> Items) : IRequest<Result<int>>;