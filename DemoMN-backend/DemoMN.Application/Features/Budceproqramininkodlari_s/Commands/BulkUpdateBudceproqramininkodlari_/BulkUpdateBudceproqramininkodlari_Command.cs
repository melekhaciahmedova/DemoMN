using System.Collections.Generic;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Budceproqramininkodlari_s.DTOs.Budceproqramininkodlari_;

namespace DemoMN.Application.Features.Budceproqramininkodlari_s.Commands.BulkUpdateBudceproqramininkodlari_;
public sealed record BulkUpdateBudceproqramininkodlari_Command(List<UpdateBudceproqramininkodlari_Dto> Items) : IRequest<Result<int>>;