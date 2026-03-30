using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Fealiyyetistiqameti_Esases.DTOs.Fealiyyetistiqameti_Esas;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Fealiyyetistiqameti_Esases.Commands.CreateFealiyyetistiqameti_Esas;
public sealed record CreateFealiyyetistiqameti_EsasCommand(string TextBox) : IRequest<Result<CreateFealiyyetistiqameti_EsasDto>>;