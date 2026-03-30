using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.ImzahuququolanSexsler_Esases.DTOs.ImzahuququolanSexsler_Esas;

namespace DemoMN.Application.Features.ImzahuququolanSexsler_Esases.Queries.GetImzahuququolanSexsler_EsasById;
public sealed record GetImzahuququolanSexsler_EsasByIdQuery(Guid Id) : IRequest<Result<ImzahuququolanSexsler_EsasDto>>;