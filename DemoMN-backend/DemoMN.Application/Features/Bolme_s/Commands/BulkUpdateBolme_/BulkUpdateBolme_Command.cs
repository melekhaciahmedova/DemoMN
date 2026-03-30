using System.Collections.Generic;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Bolme_s.DTOs.Bolme_;

namespace DemoMN.Application.Features.Bolme_s.Commands.BulkUpdateBolme_;
public sealed record BulkUpdateBolme_Command(List<UpdateBolme_Dto> Items) : IRequest<Result<int>>;