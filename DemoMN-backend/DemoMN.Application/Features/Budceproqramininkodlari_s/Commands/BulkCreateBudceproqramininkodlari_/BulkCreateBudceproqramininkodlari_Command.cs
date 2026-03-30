using System.Collections.Generic;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Budceproqramininkodlari_s.DTOs.Budceproqramininkodlari_;

namespace DemoMN.Application.Features.Budceproqramininkodlari_s.Commands.BulkCreateBudceproqramininkodlari_;
public sealed record BulkCreateBudceproqramininkodlari_Command(List<BulkCreateBudceproqramininkodlari_Dto> Items) : IRequest<Result<int>>;