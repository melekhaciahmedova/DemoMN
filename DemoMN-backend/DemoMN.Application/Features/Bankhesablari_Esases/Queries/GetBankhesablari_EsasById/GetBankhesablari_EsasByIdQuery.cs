using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Bankhesablari_Esases.DTOs.Bankhesablari_Esas;

namespace DemoMN.Application.Features.Bankhesablari_Esases.Queries.GetBankhesablari_EsasById;
public sealed record GetBankhesablari_EsasByIdQuery(Guid Id) : IRequest<Result<Bankhesablari_EsasDto>>;