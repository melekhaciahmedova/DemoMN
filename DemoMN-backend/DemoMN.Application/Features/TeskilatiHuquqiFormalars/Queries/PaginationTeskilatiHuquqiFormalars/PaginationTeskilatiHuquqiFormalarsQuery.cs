using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.TeskilatiHuquqiFormalars.DTOs.TeskilatiHuquqiFormalar;

namespace DemoMN.Application.Features.TeskilatiHuquqiFormalars.Queries.PaginationTeskilatiHuquqiFormalars;
public sealed record PaginationTeskilatiHuquqiFormalarQuery(QueryParams QueryParams) : IRequest<Result<PagedResult<TeskilatiHuquqiFormalarDto>>>;