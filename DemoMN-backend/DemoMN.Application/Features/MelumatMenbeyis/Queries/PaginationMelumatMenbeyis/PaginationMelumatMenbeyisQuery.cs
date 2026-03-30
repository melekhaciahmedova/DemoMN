using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.MelumatMenbeyis.DTOs.MelumatMenbeyi;

namespace DemoMN.Application.Features.MelumatMenbeyis.Queries.PaginationMelumatMenbeyis;
public sealed record PaginationMelumatMenbeyiQuery(QueryParams QueryParams) : IRequest<Result<PagedResult<MelumatMenbeyiDto>>>;