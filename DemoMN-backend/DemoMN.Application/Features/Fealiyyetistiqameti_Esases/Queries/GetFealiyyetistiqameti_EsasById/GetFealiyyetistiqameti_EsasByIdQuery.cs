using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Fealiyyetistiqameti_Esases.DTOs.Fealiyyetistiqameti_Esas;

namespace DemoMN.Application.Features.Fealiyyetistiqameti_Esases.Queries.GetFealiyyetistiqameti_EsasById;
public sealed record GetFealiyyetistiqameti_EsasByIdQuery(Guid Id) : IRequest<Result<Fealiyyetistiqameti_EsasDto>>;