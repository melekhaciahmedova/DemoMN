using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Fealiyyetistiqameti_Esases.DTOs.Fealiyyetistiqameti_Esas;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Fealiyyetistiqameti_Esases.Commands.UpdateFealiyyetistiqameti_Esas;
public sealed record UpdateFealiyyetistiqameti_EsasCommand(Guid Id, string TextBox) : IRequest<Result<UpdateFealiyyetistiqameti_EsasDto>>;