using System.Collections.Generic;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Kontragentler_Umumimelumats.DTOs.Kontragentler_Umumimelumat;

namespace DemoMN.Application.Features.Kontragentler_Umumimelumats.Commands.BulkCreateKontragentler_Umumimelumat;
public sealed record BulkCreateKontragentler_UmumimelumatCommand(List<BulkCreateKontragentler_UmumimelumatDto> Items) : IRequest<Result<int>>;