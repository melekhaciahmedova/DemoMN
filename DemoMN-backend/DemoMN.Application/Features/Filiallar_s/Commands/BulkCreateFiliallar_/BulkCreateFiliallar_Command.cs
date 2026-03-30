using System.Collections.Generic;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Filiallar_s.DTOs.Filiallar_;

namespace DemoMN.Application.Features.Filiallar_s.Commands.BulkCreateFiliallar_;
public sealed record BulkCreateFiliallar_Command(List<BulkCreateFiliallar_Dto> Items) : IRequest<Result<int>>;