using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Fond_s.DTOs.Fond_;

namespace DemoMN.Application.Features.Fond_s.Commands.UpdateFond_;
public sealed class UpdateFond_CommandHandler(IFond_Repository repository, IMapper mapper) : IRequestHandler<UpdateFond_Command, Result<UpdateFond_Dto>>
{
    public async Task<Result<UpdateFond_Dto>> Handle(UpdateFond_Command request, CancellationToken cancellationToken)
    {
        try
        {
            var entity = await repository.GetByIdAsync(request.Id, true, cancellationToken);
            if (entity == null)
                return Result<UpdateFond_Dto>.Fail("Fond_ not found");
            mapper.Map(request, entity);
            entity.UpdatedAt = DateTime.Now;
            await repository.SaveAsync(cancellationToken);
            var dto = mapper.Map<UpdateFond_Dto>(entity);
            return Result<UpdateFond_Dto>.Ok(dto, message: "Success");
        }
        catch (Exception e)
        {
            return Result<UpdateFond_Dto>.Fail(e.Message);
        }
    }
}