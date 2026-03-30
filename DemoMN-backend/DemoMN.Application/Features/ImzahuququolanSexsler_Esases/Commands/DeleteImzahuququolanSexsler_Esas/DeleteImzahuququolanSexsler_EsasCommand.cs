using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.ImzahuququolanSexsler_Esases.DTOs.ImzahuququolanSexsler_Esas;

namespace DemoMN.Application.Features.ImzahuququolanSexsler_Esases.Commands.DeleteImzahuququolanSexsler_Esas;
public sealed record DeleteImzahuququolanSexsler_EsasCommand(Guid Id) : IRequest<Result<DeleteImzahuququolanSexsler_EsasDto>>;