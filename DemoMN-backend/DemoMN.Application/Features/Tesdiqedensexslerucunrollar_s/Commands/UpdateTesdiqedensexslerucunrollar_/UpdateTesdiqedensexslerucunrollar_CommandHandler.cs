using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Tesdiqedensexslerucunrollar_s.DTOs.Tesdiqedensexslerucunrollar_;

namespace DemoMN.Application.Features.Tesdiqedensexslerucunrollar_s.Commands.UpdateTesdiqedensexslerucunrollar_;
public sealed class UpdateTesdiqedensexslerucunrollar_CommandHandler(ITesdiqedensexslerucunrollar_Repository repository, IMapper mapper) : IRequestHandler<UpdateTesdiqedensexslerucunrollar_Command, Result<UpdateTesdiqedensexslerucunrollar_Dto>>
{
    public async Task<Result<UpdateTesdiqedensexslerucunrollar_Dto>> Handle(UpdateTesdiqedensexslerucunrollar_Command request, CancellationToken cancellationToken)
    {
        try
        {
            var entity = await repository.GetByIdAsync(request.Id, true, cancellationToken);
            if (entity == null)
                return Result<UpdateTesdiqedensexslerucunrollar_Dto>.Fail("Tesdiqedensexslerucunrollar_ not found");
            mapper.Map(request, entity);
            entity.UpdatedAt = DateTime.Now;
            await repository.SaveAsync(cancellationToken);
            var dto = mapper.Map<UpdateTesdiqedensexslerucunrollar_Dto>(entity);
            return Result<UpdateTesdiqedensexslerucunrollar_Dto>.Ok(dto, message: "Success");
        }
        catch (Exception e)
        {
            return Result<UpdateTesdiqedensexslerucunrollar_Dto>.Fail(e.Message);
        }
    }
}