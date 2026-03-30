using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Mexarics.DTOs.Mexaric;

namespace DemoMN.Application.Features.Mexarics.Queries.PaginationMexarics;
public sealed record PaginationMexaricQuery(QueryParams QueryParams) : IRequest<Result<PagedResult<MexaricDto>>>;