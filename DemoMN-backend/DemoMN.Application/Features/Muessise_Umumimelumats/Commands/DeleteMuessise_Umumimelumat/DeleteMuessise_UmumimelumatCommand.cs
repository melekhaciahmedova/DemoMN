using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Muessise_Umumimelumats.DTOs.Muessise_Umumimelumat;

namespace DemoMN.Application.Features.Muessise_Umumimelumats.Commands.DeleteMuessise_Umumimelumat;
public sealed record DeleteMuessise_UmumimelumatCommand(Guid Id) : IRequest<Result<DeleteMuessise_UmumimelumatDto>>;