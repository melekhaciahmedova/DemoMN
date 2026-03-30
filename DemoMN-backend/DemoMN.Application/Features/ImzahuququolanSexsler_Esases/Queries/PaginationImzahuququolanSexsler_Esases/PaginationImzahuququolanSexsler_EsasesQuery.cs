using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.ImzahuququolanSexsler_Esases.DTOs.ImzahuququolanSexsler_Esas;

namespace DemoMN.Application.Features.ImzahuququolanSexsler_Esases.Queries.PaginationImzahuququolanSexsler_Esases;
public sealed record PaginationImzahuququolanSexsler_EsasQuery(QueryParams QueryParams, Guid? Muessise_TabelimuessiselerId = null, Guid? Vezifeler_EsasId = null) : IRequest<Result<PagedResult<ImzahuququolanSexsler_EsasDto>>>;