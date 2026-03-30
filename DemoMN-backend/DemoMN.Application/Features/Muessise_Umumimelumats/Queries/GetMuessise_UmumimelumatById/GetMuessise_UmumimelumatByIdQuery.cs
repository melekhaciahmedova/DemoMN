using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Muessise_Umumimelumats.DTOs.Muessise_Umumimelumat;

namespace DemoMN.Application.Features.Muessise_Umumimelumats.Queries.GetMuessise_UmumimelumatById;
public sealed record GetMuessise_UmumimelumatByIdQuery(Guid Id) : IRequest<Result<Muessise_UmumimelumatDto>>;