using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Teserrufatemeliyyatlari_Esases.DTOs.Teserrufatemeliyyatlari_Esas;

namespace DemoMN.Application.Features.Teserrufatemeliyyatlari_Esases.Queries.PaginationTeserrufatemeliyyatlari_Esases;
public sealed record PaginationTeserrufatemeliyyatlari_EsasQuery(QueryParams QueryParams, Guid? Tesnifatkodununkateqoriyasi_Id = null, Guid? MelumatMenbeyiId = null, Guid? MedaxilId = null, Guid? MexaricId = null) : IRequest<Result<PagedResult<Teserrufatemeliyyatlari_EsasDto>>>;