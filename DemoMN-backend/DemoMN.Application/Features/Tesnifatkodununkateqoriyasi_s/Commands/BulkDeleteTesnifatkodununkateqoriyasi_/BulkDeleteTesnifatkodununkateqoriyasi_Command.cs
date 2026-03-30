using System.Collections.Generic;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;

namespace DemoMN.Application.Features.Tesnifatkodununkateqoriyasi_s.Commands.BulkDeleteTesnifatkodununkateqoriyasi_;
public sealed record BulkDeleteTesnifatkodununkateqoriyasi_Command(List<Guid> Ids) : IRequest<Result<int>>;