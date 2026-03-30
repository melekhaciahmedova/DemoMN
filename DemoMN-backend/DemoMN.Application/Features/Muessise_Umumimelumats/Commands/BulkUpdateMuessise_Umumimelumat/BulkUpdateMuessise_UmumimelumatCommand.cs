using System.Collections.Generic;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Muessise_Umumimelumats.DTOs.Muessise_Umumimelumat;

namespace DemoMN.Application.Features.Muessise_Umumimelumats.Commands.BulkUpdateMuessise_Umumimelumat;
public sealed record BulkUpdateMuessise_UmumimelumatCommand(List<UpdateMuessise_UmumimelumatDto> Items) : IRequest<Result<int>>;