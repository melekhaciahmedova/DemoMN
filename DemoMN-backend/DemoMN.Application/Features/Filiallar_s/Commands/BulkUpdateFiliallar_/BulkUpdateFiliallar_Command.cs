using System.Collections.Generic;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Filiallar_s.DTOs.Filiallar_;

namespace DemoMN.Application.Features.Filiallar_s.Commands.BulkUpdateFiliallar_;
public sealed record BulkUpdateFiliallar_Command(List<UpdateFiliallar_Dto> Items) : IRequest<Result<int>>;