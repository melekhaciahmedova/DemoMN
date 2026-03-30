using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Fealiyyetistiqameti_Esases.DTOs.Fealiyyetistiqameti_Esas;

namespace DemoMN.Application.Features.Fealiyyetistiqameti_Esases.Commands.DeleteFealiyyetistiqameti_Esas;
public sealed record DeleteFealiyyetistiqameti_EsasCommand(Guid Id) : IRequest<Result<DeleteFealiyyetistiqameti_EsasDto>>;