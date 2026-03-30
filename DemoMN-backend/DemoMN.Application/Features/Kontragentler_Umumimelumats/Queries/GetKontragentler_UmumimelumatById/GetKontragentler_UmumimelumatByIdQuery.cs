using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Kontragentler_Umumimelumats.DTOs.Kontragentler_Umumimelumat;

namespace DemoMN.Application.Features.Kontragentler_Umumimelumats.Queries.GetKontragentler_UmumimelumatById;
public sealed record GetKontragentler_UmumimelumatByIdQuery(Guid Id) : IRequest<Result<Kontragentler_UmumimelumatDto>>;