
using MediatR;
using DemoMN.Application.Common.BaseGenerics;

namespace DemoMN.Application.Features.TeskilatiHuquqiFormalars.Queries.CustomGet;

public sealed record GetTeskilatiHuquqiFormalarByIdCustomQuery(
    Guid Id,
    string Fields
) : IRequest<Result<object>>;
