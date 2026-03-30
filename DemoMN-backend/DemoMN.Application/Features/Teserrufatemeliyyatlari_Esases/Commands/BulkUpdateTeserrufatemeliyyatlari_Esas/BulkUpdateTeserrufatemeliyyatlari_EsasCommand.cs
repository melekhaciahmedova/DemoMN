using System.Collections.Generic;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Teserrufatemeliyyatlari_Esases.DTOs.Teserrufatemeliyyatlari_Esas;

namespace DemoMN.Application.Features.Teserrufatemeliyyatlari_Esases.Commands.BulkUpdateTeserrufatemeliyyatlari_Esas;
public sealed record BulkUpdateTeserrufatemeliyyatlari_EsasCommand(List<UpdateTeserrufatemeliyyatlari_EsasDto> Items) : IRequest<Result<int>>;