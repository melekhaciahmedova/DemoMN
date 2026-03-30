using System.Collections.Generic;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Fond_s.DTOs.Fond_;

namespace DemoMN.Application.Features.Fond_s.Commands.BulkCreateFond_;
public sealed record BulkCreateFond_Command(List<BulkCreateFond_Dto> Items) : IRequest<Result<int>>;