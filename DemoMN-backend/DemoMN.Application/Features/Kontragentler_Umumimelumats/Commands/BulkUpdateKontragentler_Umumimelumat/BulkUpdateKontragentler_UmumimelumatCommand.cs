using System.Collections.Generic;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Kontragentler_Umumimelumats.DTOs.Kontragentler_Umumimelumat;

namespace DemoMN.Application.Features.Kontragentler_Umumimelumats.Commands.BulkUpdateKontragentler_Umumimelumat;
public sealed record BulkUpdateKontragentler_UmumimelumatCommand(List<UpdateKontragentler_UmumimelumatDto> Items) : IRequest<Result<int>>;