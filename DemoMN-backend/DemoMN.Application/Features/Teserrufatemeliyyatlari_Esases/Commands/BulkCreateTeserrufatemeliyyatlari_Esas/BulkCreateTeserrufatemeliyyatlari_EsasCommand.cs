using System.Collections.Generic;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Teserrufatemeliyyatlari_Esases.DTOs.Teserrufatemeliyyatlari_Esas;

namespace DemoMN.Application.Features.Teserrufatemeliyyatlari_Esases.Commands.BulkCreateTeserrufatemeliyyatlari_Esas;
public sealed record BulkCreateTeserrufatemeliyyatlari_EsasCommand(List<BulkCreateTeserrufatemeliyyatlari_EsasDto> Items) : IRequest<Result<int>>;