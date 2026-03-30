using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.MuhasibatUcotundaHesablamaUsulus.DTOs.MuhasibatUcotundaHesablamaUsulu;

namespace DemoMN.Application.Features.MuhasibatUcotundaHesablamaUsulus.Queries.PaginationMuhasibatUcotundaHesablamaUsulus;
public sealed record PaginationMuhasibatUcotundaHesablamaUsuluQuery(QueryParams QueryParams) : IRequest<Result<PagedResult<MuhasibatUcotundaHesablamaUsuluDto>>>;