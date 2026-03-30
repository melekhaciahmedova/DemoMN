using System.Collections.Generic;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Tesnifatkodununkateqoriyasi_s.DTOs.Tesnifatkodununkateqoriyasi_;

namespace DemoMN.Application.Features.Tesnifatkodununkateqoriyasi_s.Commands.BulkCreateTesnifatkodununkateqoriyasi_;
public sealed record BulkCreateTesnifatkodununkateqoriyasi_Command(List<BulkCreateTesnifatkodununkateqoriyasi_Dto> Items) : IRequest<Result<int>>;