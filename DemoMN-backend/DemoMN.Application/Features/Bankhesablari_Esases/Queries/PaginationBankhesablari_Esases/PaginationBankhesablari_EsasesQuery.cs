using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Bankhesablari_Esases.DTOs.Bankhesablari_Esas;

namespace DemoMN.Application.Features.Bankhesablari_Esases.Queries.PaginationBankhesablari_Esases;
public sealed record PaginationBankhesablari_EsasQuery(QueryParams QueryParams, Guid? Muessise_TabelimuessiselerId = null, Guid? HesabinNovuId = null, Guid? ValyutamezenneleriId = null) : IRequest<Result<PagedResult<Bankhesablari_EsasDto>>>;