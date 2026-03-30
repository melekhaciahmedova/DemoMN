
using MediatR;
using DemoMN.Application.Common.BaseGenerics;

namespace DemoMN.Application.Features.ImzahuququolanSexsler_Esases.Queries.CustomGet;

public sealed record GetImzahuququolanSexsler_EsasByIdCustomQuery(
    Guid Id,
    string Fields
) : IRequest<Result<object>>;
