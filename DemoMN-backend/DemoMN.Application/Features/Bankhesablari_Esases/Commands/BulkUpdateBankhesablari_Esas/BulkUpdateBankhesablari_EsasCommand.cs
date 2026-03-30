using System.Collections.Generic;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Bankhesablari_Esases.DTOs.Bankhesablari_Esas;

namespace DemoMN.Application.Features.Bankhesablari_Esases.Commands.BulkUpdateBankhesablari_Esas;
public sealed record BulkUpdateBankhesablari_EsasCommand(List<UpdateBankhesablari_EsasDto> Items) : IRequest<Result<int>>;