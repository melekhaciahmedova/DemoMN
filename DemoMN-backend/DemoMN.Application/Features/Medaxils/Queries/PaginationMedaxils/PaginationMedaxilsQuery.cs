using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Medaxils.DTOs.Medaxil;

namespace DemoMN.Application.Features.Medaxils.Queries.PaginationMedaxils;
public sealed record PaginationMedaxilQuery(QueryParams QueryParams) : IRequest<Result<PagedResult<MedaxilDto>>>;