using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Kontragentler_Umumimelumats.DTOs.Kontragentler_Umumimelumat;

namespace DemoMN.Application.Features.Kontragentler_Umumimelumats.Commands.DeleteKontragentler_Umumimelumat;
public sealed record DeleteKontragentler_UmumimelumatCommand(Guid Id) : IRequest<Result<DeleteKontragentler_UmumimelumatDto>>;