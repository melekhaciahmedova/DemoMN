
using MediatR;
using DemoMN.Application.Common.BaseGenerics;

namespace DemoMN.Application.Features.MelumatMenbeyis.Queries.CustomGet;

public sealed record GetMelumatMenbeyiByIdCustomQuery(
    Guid Id,
    string Fields
) : IRequest<Result<object>>;
