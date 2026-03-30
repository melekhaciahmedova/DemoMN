using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.FerqlerNovus.DTOs.FerqlerNovu;

namespace DemoMN.Application.Features.FerqlerNovus.Queries.PaginationFerqlerNovus;
public sealed record PaginationFerqlerNovuQuery(QueryParams QueryParams) : IRequest<Result<PagedResult<FerqlerNovuDto>>>;