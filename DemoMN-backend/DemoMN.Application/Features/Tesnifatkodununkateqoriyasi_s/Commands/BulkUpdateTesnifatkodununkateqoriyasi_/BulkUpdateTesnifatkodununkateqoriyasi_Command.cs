using System.Collections.Generic;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Tesnifatkodununkateqoriyasi_s.DTOs.Tesnifatkodununkateqoriyasi_;

namespace DemoMN.Application.Features.Tesnifatkodununkateqoriyasi_s.Commands.BulkUpdateTesnifatkodununkateqoriyasi_;
public sealed record BulkUpdateTesnifatkodununkateqoriyasi_Command(List<UpdateTesnifatkodununkateqoriyasi_Dto> Items) : IRequest<Result<int>>;