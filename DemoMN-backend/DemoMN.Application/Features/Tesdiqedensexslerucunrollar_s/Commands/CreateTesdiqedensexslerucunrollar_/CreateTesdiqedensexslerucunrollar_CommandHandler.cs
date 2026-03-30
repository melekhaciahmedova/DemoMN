using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Tesdiqedensexslerucunrollar_s.DTOs.Tesdiqedensexslerucunrollar_;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Tesdiqedensexslerucunrollar_s.Commands.CreateTesdiqedensexslerucunrollar_;
public sealed class CreateTesdiqedensexslerucunrollar_CommandHandler(ITesdiqedensexslerucunrollar_Repository repository, IMapper mapper) : IRequestHandler<CreateTesdiqedensexslerucunrollar_Command, Result<CreateTesdiqedensexslerucunrollar_Dto>>
{
    public async Task<Result<CreateTesdiqedensexslerucunrollar_Dto>> Handle(CreateTesdiqedensexslerucunrollar_Command request, CancellationToken cancellationToken)
    {
        try
        {
            var entity = mapper.Map<Tesdiqedensexslerucunrollar_>(request);
            await repository.AddAsync(entity, cancellationToken);
            var affected = await repository.SaveAsync(cancellationToken);
            if (affected <= 0)
                return Result<CreateTesdiqedensexslerucunrollar_Dto>.Fail("Insert failed");
            var dto = mapper.Map<CreateTesdiqedensexslerucunrollar_Dto>(entity);
            return Result<CreateTesdiqedensexslerucunrollar_Dto>.Ok(dto, message: "Success");
        }
        catch (Exception e)
        {
            return Result<CreateTesdiqedensexslerucunrollar_Dto>.Fail(e.Message);
        }
    }
}