using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Teserrufatemeliyyatlari_Esases.DTOs.Teserrufatemeliyyatlari_Esas;

namespace DemoMN.Application.Features.Teserrufatemeliyyatlari_Esases.Commands.DeleteTeserrufatemeliyyatlari_Esas;
public sealed record DeleteTeserrufatemeliyyatlari_EsasCommand(Guid Id) : IRequest<Result<DeleteTeserrufatemeliyyatlari_EsasDto>>;