using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Bankhesablari_Esases.DTOs.Bankhesablari_Esas;

namespace DemoMN.Application.Features.Bankhesablari_Esases.Commands.DeleteBankhesablari_Esas;
public sealed record DeleteBankhesablari_EsasCommand(Guid Id) : IRequest<Result<DeleteBankhesablari_EsasDto>>;