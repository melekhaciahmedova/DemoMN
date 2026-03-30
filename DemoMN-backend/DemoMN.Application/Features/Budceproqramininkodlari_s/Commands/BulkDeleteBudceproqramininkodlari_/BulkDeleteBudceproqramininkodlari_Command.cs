using System.Collections.Generic;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;

namespace DemoMN.Application.Features.Budceproqramininkodlari_s.Commands.BulkDeleteBudceproqramininkodlari_;
public sealed record BulkDeleteBudceproqramininkodlari_Command(List<Guid> Ids) : IRequest<Result<int>>;