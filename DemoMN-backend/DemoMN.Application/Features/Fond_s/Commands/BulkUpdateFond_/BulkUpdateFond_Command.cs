using System.Collections.Generic;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Fond_s.DTOs.Fond_;

namespace DemoMN.Application.Features.Fond_s.Commands.BulkUpdateFond_;
public sealed record BulkUpdateFond_Command(List<UpdateFond_Dto> Items) : IRequest<Result<int>>;