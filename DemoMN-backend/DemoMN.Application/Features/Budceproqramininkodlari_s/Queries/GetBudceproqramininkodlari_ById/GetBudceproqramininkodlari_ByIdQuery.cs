using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Budceproqramininkodlari_s.DTOs.Budceproqramininkodlari_;

namespace DemoMN.Application.Features.Budceproqramininkodlari_s.Queries.GetBudceproqramininkodlari_ById;
public sealed record GetBudceproqramininkodlari_ByIdQuery(Guid Id) : IRequest<Result<Budceproqramininkodlari_Dto>>;