using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.VegiUcotundaDovriliks.DTOs.VegiUcotundaDovrilik;

namespace DemoMN.Application.Features.VegiUcotundaDovriliks.Queries.PaginationVegiUcotundaDovriliks;
public sealed record PaginationVegiUcotundaDovrilikQuery(QueryParams QueryParams) : IRequest<Result<PagedResult<VegiUcotundaDovrilikDto>>>;