using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Muessise_Umumimelumats.DTOs.Muessise_Umumimelumat;

namespace DemoMN.Application.Features.Muessise_Umumimelumats.Queries.PaginationMuessise_Umumimelumats;
public sealed record PaginationMuessise_UmumimelumatQuery(QueryParams QueryParams, Guid? NovId = null) : IRequest<Result<PagedResult<Muessise_UmumimelumatDto>>>;