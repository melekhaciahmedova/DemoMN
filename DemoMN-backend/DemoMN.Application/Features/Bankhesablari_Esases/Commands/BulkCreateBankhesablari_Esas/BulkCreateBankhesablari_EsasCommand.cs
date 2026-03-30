using System.Collections.Generic;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Bankhesablari_Esases.DTOs.Bankhesablari_Esas;

namespace DemoMN.Application.Features.Bankhesablari_Esases.Commands.BulkCreateBankhesablari_Esas;
public sealed record BulkCreateBankhesablari_EsasCommand(List<BulkCreateBankhesablari_EsasDto> Items) : IRequest<Result<int>>;