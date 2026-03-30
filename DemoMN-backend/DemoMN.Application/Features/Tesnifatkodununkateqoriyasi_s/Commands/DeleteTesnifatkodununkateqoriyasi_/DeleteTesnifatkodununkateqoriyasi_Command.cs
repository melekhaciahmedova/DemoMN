using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Tesnifatkodununkateqoriyasi_s.DTOs.Tesnifatkodununkateqoriyasi_;

namespace DemoMN.Application.Features.Tesnifatkodununkateqoriyasi_s.Commands.DeleteTesnifatkodununkateqoriyasi_;
public sealed record DeleteTesnifatkodununkateqoriyasi_Command(Guid Id) : IRequest<Result<DeleteTesnifatkodununkateqoriyasi_Dto>>;