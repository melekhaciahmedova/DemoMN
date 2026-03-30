using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Tesdiqedensexslerucunrollar_s.DTOs.Tesdiqedensexslerucunrollar_;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Tesdiqedensexslerucunrollar_s.Queries.GetTesdiqedensexslerucunrollar_ById;
public sealed class GetTesdiqedensexslerucunrollar_sQueryHandler(ITesdiqedensexslerucunrollar_Repository repository, IMapper mapper) : IRequestHandler<GetTesdiqedensexslerucunrollar_ByIdQuery, Result<Tesdiqedensexslerucunrollar_Dto>>
{
    public async Task<Result<Tesdiqedensexslerucunrollar_Dto>> Handle(GetTesdiqedensexslerucunrollar_ByIdQuery request, CancellationToken cancellationToken)
    {
        try
        {
            var item = await repository.GetByIdAsync(request.Id, ct: cancellationToken);
            if (item == null)
                return Result<Tesdiqedensexslerucunrollar_Dto>.Fail("Not found");
            return Result<Tesdiqedensexslerucunrollar_Dto>.Ok(mapper.Map<Tesdiqedensexslerucunrollar_Dto>(item));
        }
        catch (Exception e)
        {
            return Result<Tesdiqedensexslerucunrollar_Dto>.Fail(e.Message);
        }
    }
}