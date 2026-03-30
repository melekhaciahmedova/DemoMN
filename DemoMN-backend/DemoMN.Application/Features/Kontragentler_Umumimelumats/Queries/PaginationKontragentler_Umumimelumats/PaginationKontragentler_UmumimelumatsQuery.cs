using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Kontragentler_Umumimelumats.DTOs.Kontragentler_Umumimelumat;

namespace DemoMN.Application.Features.Kontragentler_Umumimelumats.Queries.PaginationKontragentler_Umumimelumats;
public sealed record PaginationKontragentler_UmumimelumatQuery(QueryParams QueryParams, Guid? KontragentinNovuId = null, Guid? CinsId = null) : IRequest<Result<PagedResult<Kontragentler_UmumimelumatDto>>>;