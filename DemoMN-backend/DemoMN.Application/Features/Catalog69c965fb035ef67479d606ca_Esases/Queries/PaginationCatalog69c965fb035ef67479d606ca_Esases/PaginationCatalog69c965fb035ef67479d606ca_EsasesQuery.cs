using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Catalog69c965fb035ef67479d606ca_Esases.DTOs.Catalog69c965fb035ef67479d606ca_Esas;

namespace DemoMN.Application.Features.Catalog69c965fb035ef67479d606ca_Esases.Queries.PaginationCatalog69c965fb035ef67479d606ca_Esases;
public sealed record PaginationCatalog69c965fb035ef67479d606ca_EsasQuery(QueryParams QueryParams, Guid? FealiyyetNovuId = null, Guid? TeskilatiHuquqiFormalarId = null, Guid? DovrilikId = null, Guid? VegiUcotundaDovrilikId = null, Guid? FerqlerNovuId = null, Guid? MuhasibatUcotundaHesablamaUsuluId = null) : IRequest<Result<PagedResult<Catalog69c965fb035ef67479d606ca_EsasDto>>>;