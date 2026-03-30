using System.Collections.Generic;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Muessise_Umumimelumats.DTOs.Muessise_Umumimelumat;

namespace DemoMN.Application.Features.Muessise_Umumimelumats.Commands.BulkCreateMuessise_Umumimelumat;
public sealed record BulkCreateMuessise_UmumimelumatCommand(List<BulkCreateMuessise_UmumimelumatDto> Items) : IRequest<Result<int>>;